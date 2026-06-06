import { useState, useEffect } from "react"

const TestCounter = () => {
    const [count, setCount] = useState(0)

    // useEffect(() => {}) викликається після кожного рендеру(mount та кожен апдейт)
    // useEffect(() => {}, []) викликається лише 1 раз після монтування 
    // useEffect(() => {}, [count,]) викликається при зміні залежностей з очищеннням при демонтувані або перед наступним ефектом

    return (
        <button onClick={()=>setCount((c) => c+1)}>Збільшити: {count}</button>
    )
}

export default TestCounter