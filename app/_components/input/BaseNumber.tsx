import { ChangeEvent, useId } from "react"

interface NumberProps {
  label?: string
  value?: string
  placeholder?: string
  onChange?: (e:ChangeEvent<HTMLInputElement>) => void
  className?: string
  required?: boolean
}

export default function BaseNumber({ label, value, placeholder, onChange, required, className }: NumberProps) {
  const id = useId()

  return (
    <div className={`relative flex flex-col ${className}`}>
      <label htmlFor={id} className={`text-xs ms-1 mbe-1 font-bold text-gray-400`}>{label}{required ? (<span className="text-red-500 ms-1.5">*</span>): ''}</label>
      <input
        id={id}
        type="number"
        value={value}
        placeholder={placeholder}
        onChange={onChange}
        className={`border px-4 rounded-2xl bg-gray-300 border-gray-200 outline-gray-200 focus:border-green-500 focus:outline-green-500 transition-all py-3 text-sm pr-16`}
      />
      <span className="absolute right-4 top-1/2 text-sm text-gray-400">일에 1번</span>
    </div>
  )
}