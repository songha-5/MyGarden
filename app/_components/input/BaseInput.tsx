import { ChangeEvent, useId } from "react"

interface InputProps {
  label?: string
  value?: string
  lg?: boolean
  placeholder?: string
  onChange?: (e:ChangeEvent<HTMLInputElement>) => void
  date?: boolean
  className?: string
  required?: boolean
}

export default function BaseInput({ label, value, lg, date, placeholder, onChange, required, className }: InputProps) {
  const id = useId()

  return (
    <div className={`flex flex-col ${className}`}>
      <label htmlFor={id} className={`text-xs ms-1 mbe-1 font-bold ${lg ? 'text-[14px] text-black-800' : 'text-gray-400'}`}>{label}{required ? (<span className="text-red-500 ms-1.5">*</span>): ''}</label>
      <input
        id={id}
        type={date ? 'date' : 'text'}
        value={value}
        placeholder={placeholder}
        onChange={onChange}
        className={`border px-4 rounded-2xl bg-gray-300 border-gray-200 outline-gray-200 focus:border-green-500 focus:outline-green-500 transition-all ${lg ? 'py-3.5 placeholder:font-bold' : 'py-3 text-sm'}`}
      />
    </div>
  )
}