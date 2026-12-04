import { readFileSync } from 'node:fs'

function isValidBarcode(barcode: string, size: number) {
  const pattern = new Array<string>(size).fill('?')

  for (let i = 0; i < barcode.length; i++) {
    const offset = i % size

    if (pattern[offset] === '?') {
      pattern[offset] = barcode[i]!
    } else if (barcode[i] === '?') {
      // noop
    } else if (pattern[offset] !== barcode[i]) {
      return false
    }
  }

  return true
}

function findShortestPattern(barcode: string) {
  return barcode.split('').reduceRight((acc, _cur, i) => {
    const size = i + 1
    return isValidBarcode(barcode, size) ? size : acc
  }, 0)
}

function p1(input: string[]) {
  return input.reduce((acc, cur) => (acc += findShortestPattern(cur)), 0)
}

function p2(input: string[]) {
  return findShortestPattern(input.join(''))
}

const text = readFileSync('input.txt', 'utf8')
// const text = `
// rgbrgbrgbr
// ?rv
// o??v???y
// ??bg?v??
// ??b?????
// ???
// `
// const text = `
// rro??
// ?g
// ?g???
// ??r?????
// ??g?
// ??
// yy?v?o
// ???v
// b?g??
// ?y??v?or
// ????r?o
// ??
// ?????
// ?r??v?r
// `

const input = text.trim().split('\n')

console.log({ p1: p1(input), p2: p2(input) })
