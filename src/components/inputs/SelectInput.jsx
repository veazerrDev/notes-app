const SelectInput = ({ label, name, value, onChange, options }) => {
    return (
        <div className="mb-4">
            <label htmlFor={ name } className="block font-semibold mb-1">{ label }</label>
            <select name={ name } id={ name } className="border rounded-lg p-2 w-full" value={ value } onChange={ onChange }>
                { options.map((option) => (
                    <option value={ option.value } key={ option.value }>{ option.label }</option>)
                ) }
                {/* 
                <option value="Medium">Середній 🟡</option>
                <option value="Low">Низький 🟢</option> */}
            </select>
        </div>
    )
}

export default SelectInput