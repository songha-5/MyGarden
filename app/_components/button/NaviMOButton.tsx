import { faPlus } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import SelectModal from "../modal/SelectModal";
import { useModalstore } from "@/store/useModalStore";

export default function NaviMOButton() {
  const openModal = useModalstore((state) => state.openModal)
  
  return (
    <button
      type="button"
      className="w-16 h-16 rounded-full bg-black-700 border-4 border-white absolute -top-12 left-1/2 -translate-x-1/2 flex justify-center align-center shadow-sm items-center cursor-pointer z-10"
      onClick={() => openModal(
        <SelectModal />
      )}
    >
      <FontAwesomeIcon icon={faPlus} className="text-white" width={18} />
    </button>
  )
}