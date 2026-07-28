import { useModalstore } from "@/store/useModalStore"
import PlantModal from "./PlantModal"
import DiaryModal from "./DiaryModal"

export default function SelectModal() {
  const openModal = useModalstore((state) => state.openModal)

  return (
    <div className="p-6 text-center min-w-100">
      <strong className="text-[20px]">무엇을 기록할까요?</strong>

      <div className="flex gap-4 flex-col mbs-6">
        <button
          type="button"
          className="flex gap-4 items-center w-full p-4 bg-green-300 rounded-2xl cursor-pointer group hover:bg-green-400 transition-all"
          onClick={() => openModal(
            <PlantModal />
          )}
        >
          <div className="flex rounded-2xl shadow-sm items-center justify-center w-14 h-14 text-2xl bg-white group-hover:scale-108 transition-all">🌱</div>
          <div className="flex-1 text-left">
            <p className="text-lg font-bold">새 식물 입양</p>
            <p className="text-sm text-gray-400">새로운 식물을 컬렉션에 추가합니다.</p>
          </div>
        </button>

        <button
          type="button"
          className="flex gap-4 items-center w-full p-4 bg-blue-300 rounded-2xl cursor-pointer group hover:bg-blue-400 transition-all"
          onClick={() => openModal(
            <DiaryModal />
          )}
        >
          <div className="flex rounded-2xl shadow-sm items-center justify-center w-14 h-14 text-2xl bg-white group-hover:scale-108 transition-all">📝</div>
          <div className="flex-1 text-left">
            <p className="text-lg font-bold">다이어리 기록</p>
            <p className="text-sm text-gray-400">물주기 완료 및 성장 일기를 작성합니다.</p>
          </div>
        </button>
      </div>
    </div>
  )
}