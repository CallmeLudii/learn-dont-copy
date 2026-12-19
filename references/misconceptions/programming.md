# Programming misconceptions

| Belief | Shows up as | Exposing question | Fix |
|---|---|---|---|
| `=` is equality like in math | `x = x + 1` "is impossible" | "What's in x before and after this line?" | Assignment = put a new value in a box |
| Variables are linked forever | `a = 5; b = a; a = 7` → expects b = 7 | "Predict b, then run it." | Names point to values; `a = 7` points a to a new value, b still points to 5 |
| Lists are copied on assignment | `b = a; b.append(1)` surprises them | "Predict a after the append, then run." | Two names, one list; use `.copy()` |
| The computer understands intent | expects code to "know what I meant" | "Read it line by line like the computer. What does it actually do?" | Trace table: line, variables, output |
| Code runs all at once | confused by order, uses var before defining | "Which line runs first?" | Step through with a debugger or prints |
| `print` = `return` | function "returns" by printing | "Store the result in a variable and print it twice. What happens?" | Return hands back a value; print only shows it |
| Off-by-one is random | `range(1, 10)` misses 10 | "How many numbers does `range(1, 10)` give?" | End is exclusive; count with a tiny example |
| Error messages are noise | ignores trace, rewrites everything | "What does the last line of the error say? Which line number?" | Read bottom line first, then the line it points to |
| If it runs, it's correct | no tests | "Which input could break it? Empty list? Zero?" | Edge cases, one small test per case |
| Where a counter is set doesn't matter | `count = 0` inside the loop, total always 1 | "Print count inside the loop. Where is it set back to 0?" | Initialise before the loop, update inside |
| Integer vs float doesn't matter | `7 / 2` vs `7 // 2` | "Predict both, then run." | Types change results |
| Async/await = parallel threads | wrong assumptions about order | "Which line prints first? Why?" | Await = pause this task, let others run |
