# adventofcode

My [Advent of Code](https://adventofcode.com/) solutions.

## CLI

```console
% npm run solve 2015/day/1
running solve from ./2015/day/1/part/1/solve.ts
74 (1ms)
running solve from ./2015/day/1/part/2/solve.ts
1795 (1ms)

2 solved (238ms)
```

## Web

Run the following in the [DevTools Console](https://devtools.chrome.com/console) while on a puzzle page (e.g. [Day 1 - Advent of Code 2015](https://adventofcode.com/2015/day/1)):

```js
import("https://mfulton26.github.io/adventofcode/solve.js");
```

URL search parameters can also be specified:

- `part: 1 | 2`: only solve a part

  ```js
  import("https://mfulton26.github.io/adventofcode/solve.js?part=2");
  ```

- `dotLetterParsing: false`: disable detection and parsing of dot-letter answers

  ```js
  import("https://mfulton26.github.io/adventofcode/solve.js?dotLetterParsing=false");
  ```
