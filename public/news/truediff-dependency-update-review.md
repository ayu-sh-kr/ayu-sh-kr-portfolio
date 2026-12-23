# Truediff helps AI agents review dependency updates

Truediff gives coding agents the file-by-file changes behind a dependency update. That includes changes to **transitive dependencies**, the packages your libraries bring into the project.

[Medad Newman introduced the free beta](https://news.ycombinator.com/item?id=51014124) on 22 December. Paste a public pull request URL into Truediff to see which packages changed, how they reached the project and what changed inside each one.

[GitHub’s dependency review](https://docs.github.com/en/pull-requests/how-tos/review-pull-requests/reviewing-dependency-changes-in-a-pull-request) shows which packages a pull request adds, removes or updates and flags known vulnerabilities. Truediff lets a coding agent look inside those packages and check **whether the update changes a function your app calls**.

## How Truediff compares npm, Python and Maven packages

- **npm.** A change to `package-lock.json` can update a package that never appears in `package.json`. You can compare two releases of one package with [`npm diff`](https://docs.npmjs.com/cli/commands/npm-diff/). Truediff gathers those comparisons for all the packages that changed.
- **Python.** In `requirements.txt`, changing `requests==2.32.3` to `requests==2.32.4` names two releases to compare. A range like `requests>=2` leaves the installed version open. The [beta](https://truediff.onetothousand.com/docs) needs [pinned versions](https://pip.pypa.io/en/stable/topics/repeatable-installs/) for Python packages.
- **Maven.** A parent POM can manage versions for many libraries. In [Newman’s Spring Boot demo](https://truediff.onetothousand.com/), changing the parent version from **3.0.8 to 3.0.9** in `pom.xml` updated 45 packages. All nine tests passed. **The application still failed to start.**

## Why Spring Boot failed to start after the upgrade

[Truediff’s report](https://truediff.onetothousand.com/example) traces the embedded Tomcat server back to Spring Boot’s web starter. Of the 45 updated packages, 29 contributed to the **6,672 lines of code** added or removed. Tomcat alone accounted for 42% of that total. Truediff counts tests and documentation separately.

<div class="dependency-table" role="region" aria-label="Selected package changes" tabindex="0">

| Package | Lines changed |
| :--- | :--- |
| Tomcat embedded core | 2,834 |
| Spring Web MVC | 1,073 |
| Spring Security Config | 212 |

</div>

The failure came from the much smaller Spring Security update. A change in how it matched incoming requests prevented the app from loading its security configuration.

A reviewer can now ask the agent to compare the new request matcher with the app’s URL rules. The team can turn that finding into a [regression test](/news/seeitfail-mutation-testing/) by starting the app with those rules in place and checking that the security configuration loads.
