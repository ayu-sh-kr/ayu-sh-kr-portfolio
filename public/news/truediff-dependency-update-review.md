# Truediff helps AI agents review dependency updates

Truediff gives coding agents a file-by-file view of what changed inside the libraries a pull request updates. That includes **transitive dependencies**, the packages those libraries bring into your project.

In [a demo by Truediff’s creator, Medad Newman](https://truediff.onetothousand.com/), a one-line Spring Boot upgrade passed all nine tests. **The application still failed to start.**

Newman [introduced the free beta on 22 December](https://news.ycombinator.com/item?id=51014124). Paste a public pull request URL into Truediff to see how each package reached your application and compare the old and new releases.

[GitHub’s dependency review](https://docs.github.com/en/pull-requests/how-tos/review-pull-requests/reviewing-dependency-changes-in-a-pull-request) lists packages added, removed or updated and flags known vulnerabilities. Truediff gives your agent the code behind those version changes so it can check whether an update alters a function your app calls.

## How Truediff compares npm, Python and Maven packages

- **npm** records exact versions in `package-lock.json`, including packages you never list in `package.json`. [`npm diff`](https://docs.npmjs.com/cli/commands/npm-diff/) compares two releases of one package. Truediff gathers comparisons for the whole pull request.
- **Python** projects need [pinned versions](https://pip.pypa.io/en/stable/topics/repeatable-installs/) for the [beta](https://truediff.onetothousand.com/docs). For example, a change from `requests==2.32.3` to `requests==2.32.4` in `requirements.txt` identifies both releases. A range like `requests>=2` leaves the installed version open.
- **Maven** lets a parent POM manage versions for many libraries. In Newman’s demo, changing the Spring Boot parent from **3.0.8 to 3.0.9** in `pom.xml` updated 45 packages.

## Why the Spring Boot app failed to start

Spring Security changed how it matched incoming requests, and the app could no longer load its security configuration. The size of the changes gave little indication of where to look.

In [Truediff’s report](https://truediff.onetothousand.com/example), 29 of the 45 packages accounted for **6,672 lines of code** added or removed. Tests and documentation are counted separately. Tomcat alone made up 42% of the total, even though the app only pulled it in through Spring Boot’s web starter.

<div class="dependency-table" role="region" aria-label="Selected package changes" tabindex="0">

| Package | Lines changed |
| :--- | :--- |
| Tomcat embedded core | 2,834 |
| Spring Web MVC | 1,073 |
| Spring Security Config | 212 |

</div>

With the report and the project open, a reviewer can ask the agent to check the app’s URL rules against the updated Spring Security matcher. A [regression test](/news/seeitfail-mutation-testing/) that starts the app with those rules in place would catch the failure the original nine missed.
