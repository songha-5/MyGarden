import { faImage } from "@fortawesome/free-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import Image from "next/image"
import { useId } from "react"

interface AddImageProps {
  className?: string
}

export default function AddImage({ className }: AddImageProps) {
  const id = useId()

  return (
    <div className={className}>
      <label htmlFor={id} className="flex justify-center items-center py-4 border-2 border-dashed border-gray-200 bg-white rounded-2xl cursor-pointer hover:bg-gray-100 transition-all">
        <FontAwesomeIcon icon={faImage} className="text-black-800 text-lg"/>
        <span className="text-black-800 text-sm font-bold ms-1">사진 첨부하기</span>
      </label>
      <input type="file" accept="image/*" id={id} className="sr-only" />

      <div className="border border-gray-200 h-30 rounded-2xl mbs-4 relative">
        <Image src={'/flower-pot.png'} alt="사진 첨부 이미지" fill className="object-cover" />
      </div>
    </div>
  )
}