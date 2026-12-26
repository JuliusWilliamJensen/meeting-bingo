const $ = id => document.getElementById(id)
const KEY = 'meeting-bingo'

let state = load() || deal(parseWords(DEFAULT_WORDS))

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY))
    if (saved.card.length === 25 && saved.marked.length === 25 && saved.words) return saved
  } catch {
    // nothing saved yet, or storage is blocked
  }
  return null
}

function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state))
  } catch {
    // still playable, just gone after a reload
  }
}

function deal(words) {
  return { words, card: makeCard(words), marked: noMarks() }
}

function noMarks() {
  return Array.from({ length: 25 }, (_, i) => i === FREE)
}

function update(next) {
  state = { ...state, ...next }
  save()
  render()
}

function toggle(i) {
  update({ marked: state.marked.map((m, j) => (j === i ? !m : m)) })
}

const cells = state.card.map((_, i) => {
  const cell = document.createElement('button')
  cell.disabled = i === FREE
  cell.addEventListener('click', () => toggle(i))
  $('card').append(cell)
  return cell
})

function render() {
  const won = wonLines(state.marked)
  const winning = new Set(won.flat())
  cells.forEach((cell, i) => {
    cell.textContent = state.card[i]
    cell.setAttribute('aria-pressed', state.marked[i])
    cell.classList.toggle('won', winning.has(i))
  })
  $('status').textContent = won.length > 1 ? `Bingo, ${won.length} lines` : won.length ? 'Bingo' : ''
}

$('new').addEventListener('click', () => update(deal(state.words)))
$('clear').addEventListener('click', () => update({ marked: noMarks() }))
$('print').addEventListener('click', () => print())

$('save').addEventListener('click', () => {
  try {
    update(deal(parseWords($('words').value)))
    $('error').textContent = ''
  } catch (e) {
    $('error').textContent = e.message
  }
})

$('reset').addEventListener('click', () => {
  update(deal(parseWords(DEFAULT_WORDS)))
  $('words').value = state.words.join('\n')
  $('error').textContent = ''
})

$('words').value = state.words.join('\n')
render()
