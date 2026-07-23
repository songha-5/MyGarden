'use client'

import { useModalstore } from "@/store/useModalStore";
import { faCalendarDays, faHouse, faPlus, faTimeline } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import SelectModal from "../modal/SelectModal";

export default function MoblieNavigation() {
  const openModal = useModalstore((state) => state.openModal)

  return (
    <nav className="relative order-1 md:hidden h-20 bg-white rounded-tr-2xl rounded-tl-2xl shadow-sm border-gray-100">
      <ul className="flex h-full justify-between items-center p-5 text-gray-500 rounded-2xl cursor-pointer">
        <li className="flex flex-col items-center mbs-2">
          <FontAwesomeIcon icon={faHouse} aria-hidden="true" width={16} className="" />
          <span className="mbs-1">Home</span>
        </li>
        <li className="flex flex-col items-center mbs-2 bg-green-100 p-2 rounded-2xl cursor-pointer text-green-600 ">
          <FontAwesomeIcon icon={faCalendarDays} aria-hidden="true" width={16} className="" />
          <span className="mbs-1">Calender</span>
        </li>
        <li className="flex flex-col items-center mbs-2 hover:bg-green-100 cursor-pointer transition-all p-2 rounded-2xl">
          <FontAwesomeIcon icon={faTimeline} aria-hidden="true" width={16} className="" />
          <span className="mbs-1">Diary</span>
        </li>
      </ul>

      <button
        type="button"
        className="w-16 h-16 rounded-full bg-black-700 border-4 border-white absolute -top-12 left-1/2 -translate-x-1/2 flex justify-center align-center shadow-sm items-center cursor-pointer"
        onClick={() => openModal(
          <SelectModal />
        )}
      >
        <FontAwesomeIcon icon={faPlus} className="text-white" width={18} />
      </button>
    </nav>
  )
}