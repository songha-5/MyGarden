import { ChangeEvent, useId, useState } from "react"
import { ZodType } from "zod"

interface InputProps {
  label?: string
  value?: string
  name: string
  lg?: boolean
  placeholder?: string
  onChange?: (e:ChangeEvent<HTMLInputElement>) => void
  date?: boolean
  className?: string
  required?: boolean
  schema?: ZodType
  onBlur?: (e: React.ChangeEvent<HTMLInputElement>) => void
  onFocus?: (e: React.ChangeEvent<HTMLInputElement>) => void
}

export default function BaseInput({ label, value, name, lg, date, placeholder, onChange, onBlur, onFocus, required, className, schema }: InputProps) {
  const id = useId()
  const [localerror, setLocalError] = useState('')
  const [isFocus, setIsFocus] = useState(false)

  // input bluer됬을때 sechema 생성
  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    setIsFocus(false)

    if (schema) {
      const result = schema.safeParse(e.target.value)

      if(!result.success) {
        setLocalError(result.error.issues[0].message)
      } else {
        setLocalError('')
      }
    }

    if (onBlur) onBlur(e)
  }

  // input에 focus됬을때 
  const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
    setIsFocus(true)

    if (onFocus) onFocus(e)
  }

  return (
    <div className={`flex flex-col ${className}`}>
      <label htmlFor={id} className={`text-xs ms-1 mbe-1 font-bold ${lg ? 'text-[14px] text-black-800' : 'text-gray-400'}`}>{label}{required ? (<span className="text-red-500 ms-1.5">*</span>): ''}</label>
      <input
        id={id}
        type={date ? 'date' : 'text'}
        value={value}
        name={name}
        placeholder={placeholder}
        onChange={onChange}
        onFocus={handleFocus}
        onBlur={handleBlur}
        className={`border px-4 rounded-2xl bg-gray-300 border-gray-200 outline-gray-200 focus:border-green-500 focus:outline-green-500 transition-all ${lg ? 'py-3.5 placeholder:font-bold' : 'py-3 text-sm'}`}
        required={required}
      />
      <p className="mbs-1 text-red-600 text-xs ms-1" aria-live="polite">{localerror}</p>
    </div>
  )
}