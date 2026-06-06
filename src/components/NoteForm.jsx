import { use, useState } from "react"
import TextInput from "./inputs/TextInput"
import SelectInput from "./inputs/SelectInput"
import TextAreaInput from "./inputs/TextAreaInput"

const NoteForm = ({ setNotes }) => {
    // const [title, setTitle] = useState("")
    // const [priority, setPriority] = useState("Medium")
    // const [category, setCategory] = useState("Study")
    // const [description, setDescription] = useState("")

    const [formData, setFormData] = useState({
        title: "",
        priority: "Medium",
        category: "Study",
        description: "",
        // time: 0,
    })
    const [isFormVisible, setIsFormVisible] = useState(false)

    const handleChange = (e) => {
        const { name, value } = e.target

        setFormData((prevState) => (
            {
                ...prevState,
                [name]: value,
            }
        ))
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        if (!formData.title || !formData.description) {
            return
        }

        const newNote = {
            id: Date.now(),
            ...formData,
        }

        // console.log("Форму надіслано", formData);
        setNotes((prevNotes) => [newNote, ...prevNotes])

        setFormData({
            title: "",
            priority: "Medium",
            category: "Study",
            description: "",
            // time: 0,
        })

        setIsFormVisible(false)
    }

    return (
        <>
            <button className="w-full bg-gray-200 border-gray-300 text-purple-800 py-2 rounded-lg cursor-pointer 
            hover:bg-purple-200 hover:border-purple-300 transition mb-4" onClick={ () => setIsFormVisible(!isFormVisible) }>
                { isFormVisible ? "Сховати форму ❌" : "Додати нову нотатку ➕" }
            </button>
            { isFormVisible && (
                <form className="mb-6" onSubmit={ handleSubmit }>

                    <TextInput label="Заговолок" name="title" value={ formData.title } onChange={ handleChange } required={ true } />

                    <SelectInput label="Пріорітет" name="priority" value={ formData.priority } onChange={ handleChange } options={
                        [
                            { value: "High", label: "Високий 🔴" },
                            { value: "Medium", label: "Середній 🟡" },
                            { value: "Low", label: "Низький 🟢" },
                        ]
                    } />

                    <SelectInput label="Категорія" name="category" value={ formData.category } onChange={ handleChange } options={
                        [
                            { value: "Self", label: "Особисте 🏠" },
                            { value: "Study", label: "Школа 🏫" },
                            { value: "Ideas", label: "Ідеї 💡" },
                        ]
                    } />

                    {/* <TextInput label="Час" name="time" value={ formData.time } onChange={ handleChange } required={ true } /> */ }

                    <TextAreaInput label="Опис" name="description" value={ formData.description } onChange={ handleChange } required={ true } />

                    <button type="sumbit" className="w-full bg-purple-500 text-white rounded-lg py-2 cursor-pointer hover:bg-purple-600">Додати нотатку</button>
                </form>
            ) }
        </>
    )
}
// КОНТРОЛЬОВАНІ НЕ КОНТРОЛЬОВАНІ ЕЛЕМЕНТИ
export default NoteForm