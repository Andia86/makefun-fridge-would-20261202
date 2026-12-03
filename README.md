# The Funniest Thing Your Fridge Would Say — make.fun entry

One line of fridge dialogue entered in the make.fun contest "The
Funniest Thing Your Fridge Would Say". The program writes the line to
`/output/entry.txt` for the judge.

![contest](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-fridge-would-5d03c971.svg)
![rank](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-fridge-would-5d03c971/Andia86/makefun-fridge-would-20261202/rank.svg)
![reward](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-fridge-would-5d03c971/Andia86/makefun-fridge-would-20261202/reward.svg)

## Run

```sh
node main.ts
```

Writes the entry line (51 characters, within the 140 limit) to
`/output/entry.txt`. The program guards the character count, the
single-line rule and plain-ASCII bytes before writing. No dependencies;
Node 22+ runs the TypeScript directly with type stripping.
