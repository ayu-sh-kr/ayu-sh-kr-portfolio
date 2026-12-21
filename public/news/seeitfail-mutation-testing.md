# seeitfail checks whether the right test catches a bug

**seeitfail** lets developers put a known bug back into their code and check whether the expected test fails. First released on December 15, the open-source command-line tool works with existing test suites. Its Maven integration reads Surefire reports to name the failing test, just as its Gradle integration reads JUnit XML.

The technique is called **mutation testing**: deliberately change working code and see whether the tests notice. With seeitfail, the developer chooses the change. A spec identifies the original code, its replacement, the command to run and, optionally, the text that should appear in the failure output. Without that last field, an unrelated failure can count as a catch.

## Two tests and a refund they missed

The [project’s Node example](https://github.com/Marshal-GG/seeitfail/tree/v2026.12.3/examples/node) has two rules: a refund needs approval, and it cannot exceed the original payment. Both tests passed on an unmodified copy. On Linux with Node 24 and seeitfail 2026.12.3, removing the approval check made the approval test fail. Doubling the permitted refund made the payment-limit test fail. Each change earned a **CAUGHT** verdict.

Two variations on the same example show what a red or green test run can hide:

<div class="results-table">

| Change and test result | Verdict |
| --- | --- |
| **Return 500 cents for a valid 499-cent refund**<span class="results-table-detail">Both tests passed. Neither checked the amount returned for an approved refund.</span> | MISSED |
| **Double the refund limit, but tell the spec to expect the approval test to fail**<span class="results-table-detail">The payment-limit test failed instead.</span> | WRONG REASON |

</div>

After the runs, the original source matched byte for byte and both tests passed again. The missing case was quite specific: the suite rejected invalid refunds but never checked what a customer would receive on a valid one.

That makes a fixed regression a useful starting point. Save the change that would bring it back, name the failure that should expose it, then run `seeitfail run`. A future edit can leave every test green; the saved spec tells the team whether those tests would still turn red for that bug.

## Sources

- [seeitfail release history and Maven runner support](https://github.com/Marshal-GG/seeitfail/blob/v2026.12.3/CHANGELOG.md)
- [seeitfail 2026.12.3 on PyPI: installation, specs and verdicts](https://pypi.org/project/seeitfail/2026.12.3/)
