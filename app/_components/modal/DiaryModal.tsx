import { useModalstore } from "@/store/useModalStore";
import { faXmark } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import BaseInput from "../input/BaseInput";
import BaseNumber from "../input/BaseNumber";
import AddButton from "../button/AddButton";
import BaseSelect from "../input/BaseSelect";

const plantOption = [
  { title: '식물1', option: '식물1' },
  { title: '식물2', option: '식물2' }
]

// 데이터를 어떻게 연결해야할지 모르겠어
// 셀렉트박스에서 보내는 데이터는 value이고, DB에서 식물구분하는건... id값이지 
// 그럼 title에는 name, option에는 id

export default function DiaryModal() {
  const { closeModal } = useModalstore()
  
  return (
    <div className="min-w-100 w-full bg-white rounded-2xl">
      <div className="flex justify-between items-center px-7 h-16">
        <strong className="text-lg">다이어리 쓰기</strong>
        <button type="button" className="bg-gray-100 w-9 h-9 cursor-pointer rounded-full" onClick={closeModal}>
          <FontAwesomeIcon icon={faXmark} className="text-gray-400" />
        </button>
      </div>

      <div className="px-6 pbs-4 pbe-10 ">
        <form action="">
          <BaseSelect label="어떤 식물의 기록인가요?" option={plantOption} />



          <BaseInput label="식물 이름 (애칭)" placeholder="예: 무럭이, 몬스테라" lg />
          <div className="flex gap-4 mbs-6">
            <BaseInput label="종류 (선택)" placeholder="예: 알로카시아" />
            <BaseNumber label="물주기 주기" placeholder="7" className="w-50"/>
          </div>
          <BaseInput label="마지막으로 물 준 날" date className="mbs-3" />

          <AddButton content="컬렉션에 추가하기" type="submit" className="mbs-14"/>
        </form>
      </div>
    </div>
  )
}