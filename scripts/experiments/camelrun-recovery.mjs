// Run with Node 24+: node scripts/experiments/camelrun-recovery.mjs <camelRun checkout>
// Upstream source: qaml-ai/run at ac72bd09a39dd97fc739d6951f33ab1404ed778f.
import assert from "node:assert/strict";
import {spawnSync} from "node:child_process";
import {mkdtempSync, rmSync} from "node:fs";
import {tmpdir} from "node:os";
import {join, resolve} from "node:path";
import {DatabaseSync} from "node:sqlite";
import {fileURLToPath, pathToFileURL} from "node:url";

const DAY = 86_400_000;
const [checkout, mode, dir, kind] = process.argv.slice(2);

async function runWorker() {
  const source = resolve(checkout, "v2/worker/src/lib/alarm-jobs.ts");
  const {AlarmJobs} = await import(pathToFileURL(source).href);
  const state = new DatabaseSync(join(dir, "agent.sqlite"));
  const tickets = new DatabaseSync(join(dir, "tickets.sqlite"));
  state.exec("CREATE TABLE IF NOT EXISTS alarm (time INTEGER NOT NULL)");
  tickets.exec("CREATE TABLE IF NOT EXISTS ticket (key TEXT UNIQUE)");
  const writeAlarm = at => {
    state.exec("DELETE FROM alarm");
    state.prepare("INSERT INTO alarm VALUES (?)").run(at);
  };
  const storage = {
    sql: {
      exec(sql, ...args) {
        const statement = state.prepare(sql);
        const records = [];
        if (statement.columns().length) records.push(...statement.all(...args));
        else statement.run(...args);
        return Object.assign(records, {toArray: () => records});
      },
    },
    getAlarm: async () => state.prepare("SELECT time FROM alarm").get()?.time ?? null,
    setAlarm: async at => writeAlarm(at),
    deleteAlarm: async () => state.exec("DELETE FROM alarm"),
  };

  const jobs = new AlarmJobs(storage, {now: () => mode === "crash" ? DAY : DAY + 60_000});
  await jobs.start();
  if (mode === "crash") await jobs.push({id: "ticket-42", fn: "ticket", time: DAY});
  const executed = await jobs.runDue(async job => {
    const key = kind === "stable" ? job.id : null;
    tickets.prepare("INSERT INTO ticket VALUES (?) ON CONFLICT(key) DO NOTHING").run(key);
    // The separate ticket store committed; the scheduler hasn't retired the job.
    if (mode === "crash") process.kill(process.pid, "SIGKILL");
  });
  assert.deepEqual(executed, ["ticket-42"]);
  assert.deepEqual(await jobs.runDue(async () => assert.fail("Completed job ran again")), []);
  const remaining = state.prepare("SELECT COUNT(*) AS count FROM camelrun_alarm_jobs").get().count;
  assert.equal(remaining, 0);
  const ticketCount = tickets.prepare("SELECT COUNT(*) AS count FROM ticket").get().count;
  console.log(`${kind}: ${ticketCount} ticket(s), ${remaining} pending jobs`);
  assert.equal(ticketCount, kind === "stable" ? 1 : 2);
}

function runExperiment() {
  assert.ok(checkout, "Pass the path to the pinned camelRun checkout");
  for (const scenario of ["unkeyed", "stable"]) {
    const workspace = mkdtempSync(join(tmpdir(), "camelrun-recovery-"));
    try {
      const call = step => spawnSync(process.execPath, [
        fileURLToPath(import.meta.url), resolve(checkout), step, workspace, scenario,
      ], {encoding: "utf8"});
      const interrupted = call("crash");
      assert.equal(interrupted.signal, "SIGKILL", interrupted.stderr);
      const resumed = call("resume");
      assert.equal(resumed.status, 0, resumed.stderr);
      process.stdout.write(resumed.stdout);
    } finally {
      rmSync(workspace, {recursive: true, force: true});
    }
  }
}

if (mode) await runWorker();
else runExperiment();
