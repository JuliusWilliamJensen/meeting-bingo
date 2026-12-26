const test = require('node:test')
const assert = require('node:assert')
const { FREE, parseWords, makeCard, wonLines } = require('../card.js')

const words = Array.from({ length: 30 }, (_, i) => `word ${i}`)
const mark = (...on) => Array.from({ length: 25 }, (_, i) => on.includes(i))

test('parseWords drops blanks and duplicates', () => {
  assert.deepStrictEqual(parseWords(' Synergy \n\nsynergy\r\nDeep dive\n'), ['Synergy', 'Deep dive'])
})

test('a card has 24 different phrases around the free field', () => {
  const card = makeCard(words)
  assert.strictEqual(card.length, 25)
  assert.strictEqual(card[FREE], 'free')
  assert.strictEqual(new Set(card).size, 25)
})

test('makeCard leaves the list alone and needs enough phrases', () => {
  const copy = [...words]
  makeCard(words)
  assert.deepStrictEqual(words, copy)
  assert.throws(() => makeCard(words.slice(0, 23)), /need 24 phrases, got 23/)
})

test('rows, columns and diagonals win', () => {
  assert.strictEqual(wonLines(mark(5, 6, 7, 8, 9)).length, 1)
  assert.strictEqual(wonLines(mark(3, 8, 13, 18, 23)).length, 1)
  assert.strictEqual(wonLines(mark(0, 6, 12, 18, 24)).length, 1)
  assert.strictEqual(wonLines(mark(4, 8, 12, 16, 20)).length, 1)
})

test('five fields across two rows are not a line', () => {
  assert.deepStrictEqual(wonLines(mark(3, 4, 5, 6, 7)), [])
})

test('a full card has all twelve lines', () => {
  assert.strictEqual(wonLines(Array(25).fill(true)).length, 12)
})
