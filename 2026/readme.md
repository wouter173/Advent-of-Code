```ts
import { readFileSync } from 'node:fs'

function p1(input: string[]) {}

function p2(input: string[]) {}

// const input = readFileSync('input.txt', 'utf8').split('')
const input = ''.split('')

console.log({ p1: p1(input), p2: p2(input) })
```
