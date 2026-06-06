import { useState, useEffect } from "react"
import NoteForm from "./components/NoteForm"
import NoteList from "./components/NoteList"

const App = () => {
  // const [notes, setNotes] = useState([])
  const [notes, setNotes] = useState(() => {
    const notes = JSON.parse(localStorage.getItem("notes"))

    return notes || []
  })
  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes))
  }, [notes])

  const deleteNote = (id) => {
    const confirmDelete = window.confirm("Дійсно видалити нотатку?")

    if(!confirmDelete) return;

    setNotes((prev) => prev.filter(n => n.id !== id))
  }

  return (
    <div className='bg-gray-100 max-w-lg mx-auto mt-10 p-6 rounded-lg shadow-lg'>
      <h1 className='text-2xl font-bold text-center mb-4'>📰Застосунок Нотатки</h1>
      <NoteForm setNotes={setNotes}/>
      <NoteList notes={notes} deleteNote={deleteNote}/>
    </div>
  )
}

export default App