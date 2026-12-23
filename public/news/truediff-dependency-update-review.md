# Truediff reveals the code changes behind dependency updates

Truediff is a new tool that shows what changed inside the libraries a pull request updates. In [a demo by its creator, Medad Newman](https://truediff.onetothousand.com/), a one-line Spring Boot upgrade passed all nine tests. **The application still failed to start.**

The pull request changed the Spring Boot parent version in `pom.xml` from **3.0.8 to 3.0.9**. Spring Boot manages versions for many of the libraries an application uses, so that one edit also updated Spring Security. A change in how it matched incoming requests meant the application could no longer load its security configuration.

## What the pull request left out

[Truediff’s report](https://truediff.onetothousand.com/example) lists 45 packages that changed versions. Of those, **29 accounted for 6,672 lines of code** added or removed. The report counts changes to tests and documentation separately.

It also shows how each package got into the application. For example, Spring Boot’s web starter pulls in the Tomcat starter, which in turn includes the embedded Tomcat server. That makes Tomcat a **transitive dependency**, even though the application never lists it directly.

<div class="results-table">

| Selected package | Lines added or removed |
| :--- | :--- |
| Tomcat embedded core | 2,834 |
| Spring Web MVC | 1,073 |
| Spring Security Config | 212 |

</div>

Tomcat alone accounted for 42% of the changes. The clue to the startup failure was in the much smaller Spring Security update.

## How to review an update

Newman [introduced the free beta on 22 December](https://news.ycombinator.com/item?id=51014124). Paste a public dependency pull request URL into Truediff to see the changes file by file. The [beta supports](https://truediff.onetothousand.com/docs) Maven, npm lockfiles and Python dependencies pinned to exact versions. A range like `requests>=2` leaves the installed version uncertain.

Truediff collects the changes. Your coding agent can then compare them with the code that uses each library. For the Spring Boot example, a useful question is whether the updated request matcher still accepts the application’s existing URL rules. A [regression test](/news/seeitfail-mutation-testing/) that starts the application with those rules in place would catch the failure the original nine missed.
