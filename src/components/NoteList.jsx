import Note from "./Note"

const NoteList = ({ notes, deleteNote }) => {
    if (notes.length === 0) {
        return <p className="text-center text-gray-500">Нотаток ще немає</p>
    }
    return (
        <ul className="space-y-4">
            {
                notes.map((note) => (
                    // <li key={note.id} className="p-4 bg-white rounded-lg shadow-md border-l-4 " 
                    // style={{
                    //     borderLeftColor: note.priority === "High" ? "#ef4444" : note.priority === "Medium" ? "oklch(90.5% 0.182 98.111)" : "#22c55e"
                    // }}
                    // >
                    //     <h3 className="text-lg font-bold">{note.title}</h3>
                    //     <p className="text-sm text-gray-600">
                    //         <strong>Категорія: </strong>
                    //         {note.category}
                    //     </p>
                    //     <p className="text-sm text-gray-600">
                    //         <strong>Пріорітет: </strong>
                    //         { note.priority }
                    //     </p>
                    //     <p className="mt-2">
                    //         <strong>Опис: </strong>
                    //         { note.description }
                    //     </p>
                    //     <button className="mt-3 inline-flex items-center text-red-600 cursor-pointer transition hover:text-red-700 " type="button" onClick={() => deleteNote(note.id)}>Видалити 🗑</button>
                    // </li>
                    <li key={ note.id }><Note note={note} deleteNote={deleteNote}/></li>
                ))
            }
        </ul>
    )
}

export default NoteList