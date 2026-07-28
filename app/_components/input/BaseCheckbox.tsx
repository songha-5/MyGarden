import { faDroplet } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { ChangeEvent, useId } from "react";

interface CheckboxProps {
  className?: string
  checked?: boolean
  name: string
  onChange?: (e:ChangeEvent<HTMLInputElement>) => void
}

export default function BaseCheckbox({ className, checked, name, onChange }: CheckboxProps) {
  const id = useId()

  return (
    <label htmlFor={id} className={`flex items-center border border-blue-400 rounded-2xl bg-[#eff6ff80] px-4 py-5 cursor-pointer hover:bg-blue-400 transition-all group ${className}`}>
      <div className="flex items-center justify-center bg-white rounded-full border border-gray-200 shadow-md shadow-gray-200 w-12 h-12 group-hover:scale-110 transition-all">
        <FontAwesomeIcon icon={faDroplet} className="text-blue-700 text-lg" />
      </div>

      <div className="ms-3 flex-1">
        <p className="text-lg font-bold">오늘 물을 주었어요</p>
        <span className="text-xs text-gray-400 ">체크 시 다음 물주기 일정이 자동 갱신됩니다.</span>
      </div>

      <input type="checkbox" name={name} id={id} onChange={onChange} className="w-5 h-5" checked={checked} />
    </label>
  )
}