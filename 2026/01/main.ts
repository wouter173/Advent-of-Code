import { readFileSync } from 'fs'

const occurances = readFileSync('input.txt', 'utf8')
  .split('\n')
  .filter(Boolean)
  .map((x) => parseInt(x))
  .reduce<Record<string, number>>((acc, cur) => {
    acc[cur] = (acc[cur] ?? 0) + 1
    return acc
  }, {})

const sortedNums = Object.entries(occurances)
  .map(([k, v]) => [parseInt(k), v] as const)
  .sort(([_ka, a], [_kb, b]) => b - a)
  .map(([k]) => k)

console.log({
  p1: sortedNums.slice(0, 3).reduce((acc, cur) => acc * cur, 1),
  p2: sortedNums
    .toReversed()
    .slice(0, 3)
    .reduce((acc, cur) => acc * cur, 1),
})
