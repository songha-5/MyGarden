'use client'

import { useModalstore } from "@/store/useModalStore"
import PlantModal from "../modal/PlantModal"
import SelectModal from "../modal/SelectModal"

interface NoDataProps {
  type: 'plant' | 'diary'
}

export default function NoData({ type }: NoDataProps) {
  const openModal = useModalstore((state) => state.openModal)
  const Img = type === 'plant' ? '🌱' : '📝'
  const title = type === 'plant' ? '컬렉션이 비어있어요' : '아직 기록이 없어요'
  const content = type === 'plant' ? '새로운 반려식물을 입양하고 관리를 시작해보세요.' : '첫 다이어리를 작성하고 성장을 기록해보세요.'
  const modalTitle = type === 'plant' ? '새 식물 등록하기' : '첫 기록 남기기'

  const handleModal = () => {
    if (type === 'plant') {
      openModal(<PlantModal />)
    } else {
      openModal(<SelectModal />)
    }
  }


  return (
    <div className="flex flex-col justify-center items-center">
      <div className="flex items-center justify-center shadow-inner w-32 h-32 bg-green-300 rounded-full">
        <span className="text-5xl">{Img}</span>
      </div>

      <div className="text-center mbs-6">
        <p className="text-2xl font-bold mb-3 text-black-base">{title}</p>
        <span className="text-gray-400 mb-8">{content}</span>
      </div>

      <button
        type="button"
        className="shadow-md bg-black-base text-white font-bold rounded-4xl px-8 py-3 mbs-8 hover:bg-black transition-all cursor-pointer"
        onClick={handleModal}
      >
        {modalTitle}
      </button>
    </div>
  )
}