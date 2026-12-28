import { addNote, editNote, removeNote } from './notes.js'

const board = document.querySelector('#board')
let notes = JSON.parse(localStorage.getItem('notes')) ?? []

function save(updated) {
  notes = updated
  localStorage.setItem('notes', JSON.stringify(notes))
}

function createCard({ id, text }) {
  const card = document.createElement('article')
  const remove = document.createElement('button')
  const content = document.createElement('textarea')

  remove.textContent = '×'
  remove.ariaLabel = 'Eliminar nota'
  remove.onclick = () => {
    save(removeNote(notes, id))
    card.remove()
  }

  content.value = text
  content.placeholder = 'Escribe algo...'
  content.ariaLabel = 'Texto de la nota'
  content.oninput = () => save(editNote(notes, id, content.value))

  card.append(remove, content)
  board.append(card)
  return content
}

document.querySelector('#add').onclick = () => {
  save(addNote(notes, crypto.randomUUID()))
  createCard(notes.at(-1)).focus()
}

notes.forEach(createCard)
