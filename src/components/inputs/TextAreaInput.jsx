const TextAreaInput = ({ label, name, value, onChange, required = false }) => {
    return (
        <div className="mb-4">
            <label htmlFor={ name } className="block font-semibold mb-1">{ label }</label>
            <textarea name={ name } id={ name } className="border rounded-lg p-2 w-full" value={ value } onChange={ onChange } required={ required }></textarea >
        </div>
    )
}

export default TextAreaInput