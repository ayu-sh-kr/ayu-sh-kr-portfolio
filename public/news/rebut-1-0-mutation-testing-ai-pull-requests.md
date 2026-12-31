# Rebut 1.0 flags weak or deleted tests in AI-generated pull requests

Tensegral has released [Rebut 1.0](https://github.com/tensegral/rebut/releases/tag/v1.0.0), an open-source tool that can block a pull request when a coding agent deletes a test file or replaces an assertion with one that always passes.

Rebut also checks how easily a bug could slip past the remaining tests. It makes small changes to the lines under review in a temporary copy of the project, then reruns the tests to see which changes go unnoticed. The technique is called **mutation testing**.

[seeitfail](/news/seeitfail-mutation-testing/) lets developers replay a known bug and [can also try changes automatically](https://github.com/Marshal-GG/seeitfail#commands). Rebut [pairs its mutation results](https://github.com/tensegral/rebut/blob/v1.0.0/docs/cli-reference.md) with a record of changes to the tests themselves. It also looks for failures in other modules that call the edited code.

## The discount that disappeared at checkout

In [Tensegral’s Python demo](https://github.com/tensegral/rebut/blob/v1.0.0/examples/demo_rebut_verify.py), a simulated coding agent changes the threshold for a bulk discount from `qty >= 10` to `qty > 10`. It deletes a test for small orders and runs only the pricing tests.

The one remaining test passes. It checks an order of 20, which qualifies for the discount under either rule.

Rebut identifies the order that slips through. For **exactly ten items** at ten apiece, the revised function charges 100 instead of 90. A separate checkout test already covers that quantity. Rebut runs it and reports the failure alongside the missing test.

The deleted test checked an order of two. Even with that test back in place, both pricing tests would have passed.

The Rust tool supports [Python, TypeScript, JavaScript, Rust and Go](https://github.com/tensegral/rebut/blob/v1.0.0/README.md). It runs the checks without calling a language model.
