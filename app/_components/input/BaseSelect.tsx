import { faAngleDown } from "@fortawesome/free-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { ChangeEvent, useId } from "react"

interface Option {
  title: string
  option: string
}

interface SelectProps {
  className?: string
  label?: string
  required?: boolean
  onChange?: (e: ChangeEvent<HTMLSelectElement>) => void
  value?: string
  name?: string
  option: Option[]
}

export default function BaseSelect({ className, label, required, option, value, name, onChange }: SelectProps) {
  const id = useId()

  return (
    <div className={`flex flex-col ${className}`}>
      <label htmlFor={id} className={`text-sm ms-1 mbe-1 font-bold text-black-base`}>{label}{required ? (<span className="text-red-500 ms-1.5">*</span>): ''}</label>
      <div className="relative">
        <select defaultValue={value ?? ""} name={name} onChange={onChange} id={id} className="w-full h-full border px-3.5 py-2.5 rounded-2xl bg-gray-300 border-gray-200 outline-gray-200 focus:border-blue-700 focus:outline-blue-700 transition-all text-black-base text-md appearance-none">
          <option value="" disabled hidden>선택해주세요</option>
          {option.map((item) => {
            return (
              <option key={item.option} value={item.option}>{item.title}</option>
            )
          })}
        </select>

        <FontAwesomeIcon icon={faAngleDown} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
      </div>
    </div>
  )
}