# RFC 10025 updates HTTP cookies: SameSite, prefixes and expiry limits

[RFC 10025](https://www.rfc-editor.org/rfc/rfc10025.html), published on 31 December 2026, replaces the HTTP cookie specification that had been in place since 2011. It brings the standard closer to the behaviour developers already encounter in browsers. Curl maintainer Daniel Stenberg [outlined the changes](https://daniel.haxx.se/blog/2027/01/01/cookies-refreshed-rfc-10025/) on the first day of 2027.

The practical changes concern session security, cross-site navigation and how long cookie state survives. Browsers had already implemented SameSite and the cookie prefixes before the standard was published; this is a standards milestone, not a new browser release.

## What SameSite means for a session

A server issuing a session cookie can indicate the circumstances under which a browser should include it in a subsequent request.

| Attribute | Cross-site behaviour |
| --- | --- |
| `SameSite=Strict` | Excludes cross-site requests, including top-level navigation |
| `SameSite=Lax` | Allows cross-site top-level navigation using safe HTTP methods |
| `SameSite=None` | Allows cross-site requests, subject to browser policy; requires `Secure` |

The new standard also specifies default handling when the attribute is absent or unrecognised; a consumer may apply a limited compatibility exception for recently created cookies. That matters to login flows which return from another site. Explicitly choosing the appropriate attribute makes the intended behaviour easier to audit.

## A cookie tied to one host

The standard documents prefixes alongside cookie attributes. A session on a single HTTPS host could use a header like this:

```http
Set-Cookie: __Host-session=opaque_value; Path=/; Secure; HttpOnly; SameSite=Lax
```

The `__Host-` prefix requires a secure origin, a root path and the absence of a `Domain` attribute. That last condition prevents the cookie from spanning subdomains. The less restrictive `__Secure-` prefix requires secure setting and transport but permits domain-scoped cookies.

Cookie names remain case-sensitive; attribute names do not. The specification also protects existing secure cookies against certain attempts to overwrite them from non-secure origins.

## What changes for application code

The standard's lifetime recommendation is at most 400 days. Browsers can choose stricter retention rules, so a distant expiry date cannot guarantee persistence. Similarly, `SameSite=None` does not override a client's policy on third-party cookies.

[Spring Boot's servlet session configuration](https://docs.spring.io/spring-boot/reference/web/servlet.html) supports explicit SameSite attributes on auto-configured Tomcat and Jetty servers and servlet-based Spring Session repositories. For a session that should survive safe top-level navigation from another site, the corresponding application property is:

```properties
server.servlet.session.cookie.same-site=lax
```

Other cookies need their own configuration. For existing applications, RFC 10025 provides a useful reference when auditing login redirects, shared-subdomain sessions and custom cookie parsing. It does not replace CSRF protections or server-side session expiry.
