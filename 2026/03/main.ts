import { readFileSync } from 'node:fs'

function getSqaurePositions({ board, cur, offset }: { board: string[][]; cur: [number, number]; offset: [number, number] }) {
  const positions = [
    [cur[0], cur[1]],
    [cur[0] + offset[0], cur[1] + offset[1]],
    [cur[0] + offset[1], cur[1] - offset[0]],
    [cur[0] + offset[0] + offset[1], cur[1] - offset[0] + offset[1]],
  ] as const

  const validPositions = positions.filter(([row, col]) => row >= 0 && row < board.length && col >= 0 && col < board[0]!.length)
  const isValid = validPositions.map(([row, col]) => board[row]![col] === '#').filter(Boolean).length === 4

  return isValid ? positions : null
}

function p1(input: string[][]) {
  let valid = 0

  for (let i = 0; i < input.length; i++) {
    const row = input[i]
    if (!row) return

    for (let j = 0; j < row.length; j++) {
      const cur = row[j]
      if (!cur) return

      if (cur === '#') {
        const offsets: number[] = []
        for (let down = i + 1; down < input.length; down++) {
          if (input[down]![j]! === '#') offsets.push(down - i)
        }

        for (const offset of offsets) {
          if (getSqaurePositions({ board: input, cur: [i, j], offset: [0, offset] })) valid += 1
        }
      }
    }
  }

  return valid
}

function p2(input: string[][]) {
  let validSquares = []

  for (let i = 0; i < input.length; i++) {
    const row = input[i]
    if (!row) return

    for (let j = 0; j < row.length; j++) {
      const cur = row[j]
      if (!cur) return

      if (cur === '#') {
        const offsets: [number, number][] = []

        for (let down = i; down < input.length; down++) {
          for (let right = j; right < row.length; right++) {
            if (input[down]![right]! === '#' && !(i === down && j === right)) offsets.push([down - i, right - j])
          }
        }

        for (const offset of offsets) {
          const squarePositions = getSqaurePositions({ board: input, cur: [i, j], offset })

          if (squarePositions !== null) {
            validSquares.push(squarePositions)
          }
        }
      }
    }
  }

  const squaresSet = new Set(
    validSquares.map((x) => x.toSorted((a, b) => a[1] - b[1]).toSorted((a, b) => a[0] - b[0])).map((x) => JSON.stringify(x)),
  )

  return squaresSet.size
}

const text = readFileSync('input.txt', 'utf8')
// const text = `
// .##..
// .##.#
// .....
// #.##.
// ..##.
// `
// const text = `
// #..#..#
// .......
// .......
// #..#..#
// .......
// .......
// #..#..#
// `

// const text = `
// #...#
// .....
// .....
// .....
// #...#
// `

// 0,1
// 1,4
// 4,3
// 3,0

// const text = `
// #######
// #######
// #######
// #######
// #######
// #######
// #######
// `

const input = text
  .trim()
  .split('\n')
  .filter(Boolean)
  .map((line) => line.split(''))

console.log({ p1: p1(input), p2: p2(input) })
