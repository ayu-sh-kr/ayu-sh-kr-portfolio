# Truediff shows the package code behind dependency updates

Truediff turns a version bump into a review of the code that actually changed, including packages the application never names directly. Medad Newman [introduced the free beta on December 22](https://news.ycombinator.com/item?id=51014124). Its public example starts with a single line in a Maven project: the Spring Boot parent moves from 3.0.8 to 3.0.9. None of the code a reviewer needs to read is on that line.

## What changed behind one Spring Boot patch?

The [public Truediff report](https://truediff.onetothousand.com/example) lists **45 packages** that moved to new versions. Only **29** contributed to its code-change total. Together they account for 3,948 lines added and 2,724 removed. Another 629 changed lines, including documentation and tests, are available to read but counted separately.

<div class="results-table">

| Package in the report | Lines added + removed |
| :--- | :--- |
| Tomcat embedded core | 2,834 |
| Spring Web MVC | 1,073 |
| Spring Security Config | 212 |

</div>

Tomcat accounts for about 42% of the 6,672 changed lines. The report traces how it got there: the application uses Spring Boot’s web starter, which brings in the Tomcat starter, which brings in Tomcat itself.

The largest diff wasn’t the one that stopped the application. In [Newman’s demonstration](https://truediff.onetothousand.com/), all nine tests passed, but a change in how Spring Security handled request matching meant the application failed at startup. That’s the distinction between **what changed upstream** and **which change matters to this application**.

## Who reads the diff?

Truediff prepares the package diffs; the developer’s own coding agent reads them alongside the application. The beta supports Maven, npm lockfiles and pinned Python dependencies. A Python requirement such as `requests>=2` alone isn’t enough: the diff needs two exact versions. Gradle, pnpm, Yarn and private registries aren’t [supported yet](https://truediff.onetothousand.com/docs).

To try the beta without installing the app, paste an existing public dependency pull request into the site. For teams [checking what their regression tests actually catch](/news/seeitfail-mutation-testing/), the Spring Boot example suggests one more check: start the application with the configuration it actually deploys, rather than running the same nine tests again.
