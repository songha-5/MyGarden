import { useModalstore } from "@/store/useModalStore";
import { faXmark } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import BaseInput from "../input/BaseInput";
import BaseNumber from "../input/BaseNumber";
import AddButton from "../button/AddButton";
import PlantThumbnail from "../input/PlantThumbnail";

export default function PlantModal() {
  const { closeModal } = useModalstore()
  
  return (
    <div className="min-w-100 w-full bg-white rounded-2xl">
      <div className="flex justify-between items-center px-7 h-16">
        <strong className="text-lg">새 식물 등록</strong>
        <button type="button" className="bg-gray-100 w-9 h-9 cursor-pointer rounded-full" onClick={closeModal}>
          <FontAwesomeIcon icon={faXmark} className="text-gray-400" />
        </button>
      </div>

      <div className="px-6 pbs-4 pbe-10 ">
        <form action="">
          <PlantThumbnail />

          <BaseInput label="식물 이름 (애칭)" placeholder="예: 무럭이, 몬스테라" lg required/>
          <div className="flex gap-4 mbs-6">
            <BaseInput label="종류 (선택)" placeholder="예: 알로카시아" />
            <BaseNumber label="물주기 주기" placeholder="7" className="w-50" required/>
          </div>
          <BaseInput label="마지막으로 물 준 날" date className="mbs-3" required/>

          <AddButton content="컬렉션에 추가하기" type="submit" className="mbs-14"/>
        </form>
      </div>
    </div>
  )
}