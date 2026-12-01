const testInput = `
[.##.] (3) (1,3) (2) (2,3) (0,2) (0,1) {3,5,4,7}
[...#.] (0,2,3,4) (2,3) (0,4) (0,1,2) (1,2,3,4) {7,5,12,7,2}
[.###.#] (0,1,2,3,4) (0,3,4) (0,1,2,4,5) (1,2) {10,11,11,5,10,5}
`.trim()

function isEqual(lightsA: boolean[], lightsB: boolean[]) {
  return lightsA.every((lightA, idx) => lightsB[idx] === lightA)
}

function findLeastPresses(
  endState: boolean[],
  _state: { lights: boolean[]; presses: number },
  buttons: Array<Array<number>>,
): number | undefined {
  const n = endState.length

  const encode = (arr: boolean[]) => arr.map((b) => (b ? '1' : '0')).join('')
  const endKey = encode(endState)

  const toggles = buttons.map((btn) => btn.filter((i) => i >= 0 && i < n))

  const start: boolean[] = new Array(n).fill(false)
  const q: Array<{ lights: boolean[]; dist: number }> = [{ lights: start, dist: 0 }]
  const seen = new Set<string>([encode(start)])

  while (q.length) {
    const { lights, dist } = q.shift()!
    if (encode(lights) === endKey) return dist

    for (const idxs of toggles) {
      const next = lights.slice()
      for (const idx of idxs) next[idx] = !next[idx]
      const key = encode(next)
      if (!seen.has(key)) {
        seen.add(key)
        q.push({ lights: next, dist: dist + 1 })
      }
    }
  }

  return undefined
}

async function solution(input: string) {
  return input
    .split('\n')
    .map((line) => {
      const match = line.match(/^\[(.+)\] (.+?) \{(.+)\}$/)

      return {
        joltage: match?.[3]?.split(',').map((n) => parseInt(n))!,
        lights: match?.[1]?.split('').map((val) => val === '#')!,
        buttons: match?.[2]?.split(' ').map((b) =>
          b
            .slice(1, -1)
            .split(',')
            .map((n) => parseInt(n)),
        )!,
      }
    })
    .map((machine) =>
      findLeastPresses(machine.lights, { lights: new Array(machine.lights.length).fill(false), presses: 0 }, machine.buttons),
    )
    .reduce((acc, cur) => (acc as number) + (cur as number), 0)
}

console.log('--- P1 test input ---')
console.log(await solution(testInput))

const realInput = await Bun.file('./input.txt').text()
console.log('--- P1 real input ---')
console.log(await solution(realInput))
