'use client'

import { faPlus } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import SelectModal from "../modal/SelectModal";
import { useModalstore } from "@/store/useModalStore";

export default function NaviPCButton() {
  const openModal = useModalstore((state) => state.openModal)

  return (
    <button 
      type="button"
      className="flex items-center w-full rounded-2xl justify-center py-4 bg-black-700 text-white cursor-pointer hover:bg-black transition-all"
      onClick={() => openModal(
        <SelectModal />
      )}
    >
      <FontAwesomeIcon icon={faPlus} className="text-white me-2" width={14} height={16} />
      새로 기록하기
    </button>
  )
}