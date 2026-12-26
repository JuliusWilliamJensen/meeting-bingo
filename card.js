// Plain script instead of a module, so index.html also works from file://
const SIZE = 5
const FREE = 12
const NEEDED = SIZE * SIZE - 1

function parseWords(text) {
  const seen = new Set()
  const words = []
  for (const line of text.split('\n')) {
    const word = line.trim()
    if (!word || seen.has(word.toLowerCase())) continue
    seen.add(word.toLowerCase())
    words.push(word)
  }
  return words
}

function makeCard(words, random = Math.random) {
  if (words.length < NEEDED) throw new Error(`need ${NEEDED} phrases, got ${words.length}`)
  const pool = [...words]
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1))
    ;[pool[i], pool[j]] = [pool[j], pool[i]]
  }
  const card = pool.slice(0, NEEDED)
  card.splice(FREE, 0, 'free')
  return card
}

function lines() {
  const n = [...Array(SIZE).keys()]
  return [
    ...n.map(row => n.map(col => row * SIZE + col)),
    ...n.map(col => n.map(row => row * SIZE + col)),
    n.map(i => i * SIZE + i),
    n.map(i => i * SIZE + SIZE - 1 - i),
  ]
}

function wonLines(marked) {
  return lines().filter(line => line.every(i => marked[i]))
}

if (typeof module !== 'undefined') module.exports = { FREE, parseWords, makeCard, wonLines }
