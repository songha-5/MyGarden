import { faCamera } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Image from "next/image";
import { useId } from "react";

interface ThumbnailProps {
  name: string
}

export default function PlantThumbnail({ name }: ThumbnailProps) {
  const id = useId()

  return (
    <div className="flex flex-col items-center justify-center mbe-8 relative">
      {/* 썸네일 박스 */}
      <div className="relative w-40 h-40 border border-gray-200 rounded-2xl">
        <label htmlFor={id} className="flex w-full h-full rounded-2xl cursor-pointer">
          {/* 썸네일 */}
          <div className="flex justify-center items-center bg-gray-100 w-full h-full rounded-2xl">
            <FontAwesomeIcon icon={faCamera} className="text-gray-400 text-4xl" />
          </div>
          {/* 실제 이미지 */}
          <Image src={'/flower-pot.png'} alt="이미지등록 썸네일" fill className="object-cover" /> 
        </label>
        <input type="file" accept="image/*" id={id} className="sr-only" name={name} />
      </div>
      <span className="mbs-3 text-sm font-bold text-black-800">프로필 사진 (선택)</span>
    </div>
  )
}