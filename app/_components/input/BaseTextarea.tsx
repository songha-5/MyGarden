import { useId } from "react"

interface TextareaProps {
  label: string
  name: string
  placeholder?: string
  className?: string
}


export default function BaseTextarea({ label, name, placeholder, className }: TextareaProps) {
  const id = useId()

  return (
    <div className={className}>
      <label htmlFor={id} className={`text-sm ms-1 mbe-1 font-bold text-black-base`}>{label}</label>
      <textarea placeholder={placeholder} id={id} name={name} className="min-h-24 max-h-24 w-full p-4 border border-gray-200 rounded-2xl focus-visible:outline-blue-700 focus:outline-2" />
    </div>
  )
}