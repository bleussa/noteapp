export function addNote(notes, id) {
  return [...notes, { id, text: '' }]
}

export function editNote(notes, id, text) {
  return notes.map((note) => (note.id === id ? { ...note, text } : note))
}

export function removeNote(notes, id) {
  return notes.filter((note) => note.id !== id)
}
