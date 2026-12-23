# Truediff shows the code behind a dependency update

Truediff turns a version change in a pull request into a file-by-file comparison of the old and new libraries. Give that report to your coding agent and it can check how the changes affect your application.

Medad Newman [introduced Truediff on 22 December](https://news.ycombinator.com/item?id=51014124). Paste a public pull request URL into the site to try it. The [free beta](https://truediff.onetothousand.com/docs) supports Maven projects, npm lockfiles and Python dependencies pinned to exact versions.

In [Newman’s demonstration](https://truediff.onetothousand.com/), a Spring Boot patch passed all nine tests. **The application still failed to start.**

## One line in the pull request

The only edit in `pom.xml` was a change to the Spring Boot parent version from **3.0.8 to 3.0.9**. Spring Boot manages versions for many of the libraries the app uses. That single edit moved 45 packages to new versions.

[Truediff’s report](https://truediff.onetothousand.com/example) shows how each package reached the application. Spring Boot’s web starter, for example, pulls in the Tomcat starter, which brings in the embedded server. You can inspect the code changes in Tomcat even though the app never names that **transitive dependency** in its own `pom.xml`.

Of the 45 packages, **29** contributed to the report’s total of **6,672 lines of code** added or removed. Truediff lists tests and documentation separately.

<div class="dependency-table" role="region" aria-label="Selected package changes" tabindex="0">

| Package | Lines changed |
| :--- | :--- |
| Tomcat embedded core | 2,834 |
| Spring Web MVC | 1,073 |
| Spring Security Config | 212 |

</div>

Tomcat accounted for 42% of those lines. The change that stopped the app was in Spring Security.

## Why the app failed to start

Spring Security had changed how it matched incoming requests to security rules. When the application started, it could no longer load its existing configuration.

A reviewer can give the agent a specific question to answer using both Truediff’s report and the application code. **Will the new request matcher accept our existing URL rules?** That question also points to the [regression test](/news/seeitfail-mutation-testing/) the original nine missed. Start the app with those rules in place and check that the security configuration loads.
