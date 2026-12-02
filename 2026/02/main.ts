import { readFileSync } from 'node:fs'

function p1(input: string[]) {
  const p = 'roygbv'.split('')

  return input.reduce((acc, cur) => {
    const pos = acc % p.length
    const nextPos = p.indexOf(cur)

    if (nextPos <= pos) {
      const offset = p.length - pos
      return acc + offset + nextPos
    }

    return acc + nextPos - pos
  }, 0)
}

function p2(input: string[]) {
  const x = ['r', 'v', 'b', 'g', 'y', 'o']
  const sorted = input.toSorted((a, b) => x.indexOf(a) - x.indexOf(b))
  return p1(sorted)
}

const input = readFileSync('input.txt', 'utf8').trim().split('')
// const input = 'roygbv'.split('')
// const input = 'vbgyor'.split('')
// const input = 'vvvvvv'.split('')
// const input = 'vrvbvg'.split('')
// const input = 'groovyyoyo'.split('')
// const input = 'roygbvroygbvroygbv'.split('')

console.log({ p1: p1(input), p2: p2(input) })
