import assert from 'node:assert/strict'
import { test } from 'node:test'
import { addNote, editNote, removeNote } from '../src/notes.js'

const notes = [
  { id: 'a', text: 'Comprar pan' },
  { id: 'b', text: 'Estudiar' }
]

test('añade una nota vacía al final', () => {
  assert.deepEqual(addNote(notes, 'c'), [...notes, { id: 'c', text: '' }])
})

test('edita solo la nota indicada', () => {
  assert.deepEqual(editNote(notes, 'a', 'Comprar leche'), [
    { id: 'a', text: 'Comprar leche' },
    { id: 'b', text: 'Estudiar' }
  ])
})

test('elimina solo la nota indicada', () => {
  assert.deepEqual(removeNote(notes, 'a'), [{ id: 'b', text: 'Estudiar' }])
})
