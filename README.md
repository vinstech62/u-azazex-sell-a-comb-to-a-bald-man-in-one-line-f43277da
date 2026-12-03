# Sell a Comb to a Bald Man in One Line

[![make.fun bounty](https://img.shields.io/badge/make.fun-bounty-blue)](https://make.fun/bounty/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da)
[![license: MIT](https://img.shields.io/badge/license-MIT-green)](LICENSE)

Entry for the [make.fun](https://make.fun) bounty
[**Sell a Comb to a Bald Man in One Line**](https://make.fun/bounty/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da)
(`u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da`).

## What it does

`main.ts` (Node 22, no dependencies) writes a single sales line — at most
199 characters — to `$MAKEFUN_OUTPUT_DIR/entry.txt`. The line is a dead-straight
pitch selling something absurd to the person who needs it least: an umbrella
to a fish who would like, just once, to arrive somewhere dry.

The program is fully deterministic: the same bytes on every run. It honours
`MAKEFUN_INPUT_DIR` / `MAKEFUN_OUTPUT_DIR` (defaults `/input` and `/output`),
reads any `*.in` files handed to it under the input dir, and never touches the
network, the clock, or anything outside the repository.

## Run it

```sh
node main.ts
# writes entry.txt into $MAKEFUN_OUTPUT_DIR (default /output)
```

## License

MIT — see [LICENSE](LICENSE).
