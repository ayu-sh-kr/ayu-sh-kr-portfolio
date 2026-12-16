# Ocelot brings compile-time concurrency checks to a new systems language

The worker example for Ocelot, a new systems programming language, has two nearly identical lines just before it prints the result. One waits for worker `a` to finish. The other waits for worker `b`. Copy the first line over the second and Ocelot’s compiler catches the mistake before either worker starts.

The [Pomar 0.1 release](/news/pomarlang-fast-native-builds/) brought another compiler check to systems programming this week, asking callers to mark data a function can change. Ocelot focuses on how concurrent tasks share work. Its runtime uses an **Immix garbage collector** to reclaim memory automatically.

## Two workers, eight jobs

In the project’s example, the main function sends the numbers zero through seven down a **typed channel**, a queue that carries 32-bit integers. Two workers each take one number at a time, square it and send the result back through a second channel. Only the main function adds up the squares, so the workers can finish in any order without competing to update a shared total.

Both queues have a fixed capacity. If one fills up, the next sender waits for space. When the main function closes the jobs channel, the workers can finish what’s left in the queue and exit.

Starting a worker with `spawn` returns a handle called a *future*. Calling `join()` waits for that worker to finish and consumes its handle. That last detail is what lets the compiler catch a duplicated line. If both calls say `a.join()`, the second one points to a handle the first has already used. With one join for each worker, the main function knows both have finished when it prints the total.

## Sources

- [Ocelot compiler and worker example](https://github.com/ocelotlang/ocelot#concurrency)
- [Ocelot language specification](https://github.com/ocelotlang/ocelot/blob/master/docs/OCELOT_SPECIFICATION.adoc)
