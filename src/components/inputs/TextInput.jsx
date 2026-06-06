const TextInput = ({label, name, value, onChange, required=false}) => {
  return (
      <div className="mb-4">
          <label htmlFor={name} className="block font-semibold mb-1">{label}</label>
          <input type="text" value={ value } className="border rounded-lg p-2 w-full" id="title" onChange={ onChange } name={name} required={required}/>
      </div>
  )
}

export default TextInput