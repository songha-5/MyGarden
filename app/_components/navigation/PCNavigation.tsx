'use client'

import { faCalendarDays, faHouse, faLeaf, faPlus, faTimeline } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import SelectModal from "../modal/SelectModal";
import { useModalstore } from "@/store/useModalStore";

export default function PCNavigation() {
  const openModal = useModalstore((state) => state.openModal)

  return (
    <nav className={`flex-col bg-white p-8 hidden md:flex w-74 shadow-sm border-r border-gray-100`}>
     <h1 className="text-2xl font-bold flex mbe-10">
        <FontAwesomeIcon icon={faLeaf} aria-hidden="true" width={30} className="text-green-500" />
        <span className="ms-2">My Garden</span>
      </h1>
      <ul className="text-gray-500 flex-1">
        <li className="hover:bg-gray-100 rounded-2xl bg-green-300 font-bold text-green-800 cursor-pointer flex px-5 py-4 transition-all">
          <FontAwesomeIcon icon={faHouse} aria-hidden="true" width={16} className="" />
          <span className="ms-3">컬렉션 홈</span>
        </li>
        <li className="hover:bg-gray-100 rounded-2xl cursor-pointer flex px-5 py-4 transition-all">
          <FontAwesomeIcon icon={faCalendarDays} aria-hidden="true" width={16} className="" />
          <span className="ms-3">물주기 달력</span>
        </li>
        <li className="hover:bg-gray-100 rounded-2xl cursor-pointer flex px-5 py-4 transition-all">
          <FontAwesomeIcon icon={faTimeline} aria-hidden="true" width={16} className="" />
          <span className="ms-3">다이어리</span>
        </li>
      </ul>
      <button 
        type="button"
        className="flex items-center w-full rounded-2xl justify-center py-4 bg-black-700 text-white cursor-pointer"
        onClick={() => openModal(
          <SelectModal />
        )}
      >
        <FontAwesomeIcon icon={faPlus} className="text-white me-2" width={14} height={16} />
        새로 기록하기
      </button> 
    </nav>
  )
}