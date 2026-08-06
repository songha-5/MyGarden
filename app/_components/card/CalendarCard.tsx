import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faDroplet, faLeaf } from "@fortawesome/free-solid-svg-icons";


export default function CalendarCard() {
  return (
    <article className="flex gap-4 flex-col mbs-4">
      <div className="flex flex-1 items-center  border border-gray-200 shadow-sm hover:shadow-lg rounded-2xl px-4 py-5 bg-white transition-all">
        {/* icon */}
        <div className="flex items-center justify-center w-13 h-13 bg-green-400 rounded-full">
          <FontAwesomeIcon icon={faLeaf} className="text-green-600 text-xl" />
        </div>

        <div className="ms-4 flex-1">
          {/* 식물이름 / 물주기 완료 태그 */}
          <div className="flex items-center">
            <span className="text-xs text-red-600 bg-red-200 px-2 py-0.5 rounded-2xl">식물이름</span>
            <span className="ms-1 text-xs text-blue-700 px-2 py-0.5 border border-blue-600 rounded-2xl">물주기 완료</span>
          </div>

          <p className="text-sm mbs-1.5">반가워! [식물이름]🪴 오늘부터 잘 부탁해.</p>
        </div>
      </div>


      <div className="flex flex-1 items-center border border-gray-200 shadow-sm hover:shadow-lg rounded-2xl px-4 py-5 bg-white transition-all">
        {/* icon */}
        <div className="flex items-center justify-center w-13 h-13 bg-blue-400 rounded-full">
          <FontAwesomeIcon icon={faDroplet} className="text-blue-700 text-xl" />
        </div>

        <div className="ms-4 flex-1">
          {/* 식물이름 / 물주기 완료 태그 */}
          <div className="flex items-center">
            <span className="text-xs text-red-600 bg-red-200 px-2 py-0.5 rounded-2xl">식물이름</span>
            <span className="ms-1 text-xs text-blue-700 px-2 py-0.5 border border-blue-600 rounded-2xl">물주기 완료</span>
          </div>

          <p className="text-sm mbs-1.5">반가워! [식물이름]🪴 오늘부터 잘 부탁해.</p>
        </div>
      </div>
    </article>
  )
}