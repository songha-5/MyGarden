import { ChangeEvent, useId, useState } from "react"
import { ZodType } from "zod"

interface NumberProps {
  label?: string
  value?: string
  name: string
  placeholder?: string
  onChange?: (e:ChangeEvent<HTMLInputElement>) => void
  className?: string
  required?: boolean
  schema?: ZodType
  onBlur?: (e: React.ChangeEvent<HTMLInputElement>) => void
  onFocus?: (e: React.ChangeEvent<HTMLInputElement>) => void
}

export default function BaseNumber({ label, value, name, placeholder, onChange, onBlur, onFocus, schema, required, className }: NumberProps) {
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
    <div className={`${className}`}>
      <div className={`relative flex flex-col`}>
        <label htmlFor={id} className={`text-xs ms-1 mbe-1 font-bold text-gray-400`}>{label}{required ? (<span className="text-red-500 ms-1.5">*</span>): ''}</label>
        <input
          id={id}
          type="number"
          value={value}
          name={name}
          placeholder={placeholder}
          onChange={onChange}
          onBlur={handleBlur}
          onFocus={handleFocus}
          className={`border px-4 rounded-2xl bg-gray-300 border-gray-200 outline-gray-200 focus:border-green-500 focus:outline-green-500 transition-all py-3 text-sm pr-16`}
        />
        <span className="absolute right-4 top-1/2 text-sm text-gray-400">일에 1번</span>
      </div>
      <p className="mbs-1 text-red-600 text-xs ms-1" aria-live="polite">{localerror}</p>
    </div>
  )
}