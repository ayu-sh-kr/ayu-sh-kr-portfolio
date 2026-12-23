# Truediff shows Maven dependency changes in a Spring Boot upgrade

Truediff shows the code changes inside the libraries a pull request updates. In [Medad Newman’s demonstration](https://truediff.onetothousand.com/), upgrading Spring Boot from **3.0.8 to 3.0.9** changed one line in `pom.xml`. All nine tests passed. **The application failed to start.**

Spring Boot manages versions for dozens of libraries. Changing the parent version also updated Spring Security, which changed how it matched incoming requests. The application could no longer load its security configuration.

## How to compare Maven dependencies before and after an upgrade

To see which libraries changed, run [Maven’s dependency tree command](https://maven.apache.org/plugins/maven-dependency-plugin/tree-mojo.html) twice in the same project. Save the first tree before editing `pom.xml`, then save the second after the upgrade.

```sh
# Before the upgrade
mvn dependency:tree -DoutputFile=before.txt

# After updating pom.xml
mvn dependency:tree -DoutputFile=after.txt
diff -u before.txt after.txt
```

The tree also explains why a library appears when you never added it directly. Spring Boot’s web starter pulls in the Tomcat starter, which brings in the embedded server. That makes Tomcat a **transitive dependency**.

## What changed inside the libraries?

Once you know which versions Maven selected, Truediff lets you inspect the files that changed between releases. [The Spring Boot report](https://truediff.onetothousand.com/example) lists **45 packages** that changed versions. Of those, 29 accounted for 6,672 lines of code added or removed. Truediff counts tests and documentation separately.

<div class="dependency-table" role="region" aria-label="Selected package changes" tabindex="0">

| Package | Lines changed |
| :--- | :--- |
| Tomcat embedded core | 2,834 |
| Spring Web MVC | 1,073 |
| Spring Security Config | 212 |

</div>

Tomcat accounted for 42% of the changed lines. The startup failure came from a much smaller change in Spring Security.

## How to review a dependency pull request with Truediff

Newman [introduced the free beta on 22 December](https://news.ycombinator.com/item?id=51014124). Paste a public pull request URL into Truediff to inspect each package or give the report to your coding agent. The [beta supports](https://truediff.onetothousand.com/docs) Maven, npm lockfiles and Python dependencies pinned to exact versions.

For the Spring Boot example, ask the agent to compare Spring Security’s updated request matchers with the URL rules in the application. That gives you a specific [regression test](/news/seeitfail-mutation-testing/) to add. Start the application with those rules in place and check that the security configuration loads.
