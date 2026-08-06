import { faDroplet } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Image from "next/image";

export default function Diary() {
  return (
    <div className="px-9 mbs-9 md:mbs-4">
      {/* 타이틀 */}
      <div className="relative w-full">
        <span className="shadow-sm bg-black-base text-white text-xs px-4 py-2 rounded-3xl">2026년 8월 6일</span>
        <i className="absolute block w-[calc(100%-130px)] border-b border-gray-200 right-0 top-1/2 -translate-y-1/2"></i>
      </div>

      {/* 카드 area */}
      <div className="flex flex-col mbs-8 ps-4 gap-4">
        {/* 카드 레이아웃 */}
        <div className="flex">
          {/* 아이콘 */}
          <div className="relative mbs-5">
            <i className="inline-block w-4 h-4 bg-blue-700 rounded-full border-3 border-blue-400"></i>
            <div className="absolute top-6 bottom-0 left-2 h-[calc(100%+12px)] border-l border-[#E5E7EB]"></div>
          </div>

          <div className="border border-gray-100 shadow-xs rounded-3xl ms-4 p-5 w-full bg-white">
            {/* 카드 */}
            <div>
              <div className="flex items-center">
                <span className="text-xs text-red-600 bg-red-200 px-2 py-0.5 rounded-2xl">식물이름</span>
                <span className="text-blue-700 text-xs bg-blue-400 px-1.5 py-0.5 rounded-2xl ms-1 font-bold">
                  <FontAwesomeIcon icon={faDroplet} />
                  물주기 완료
                </span>
              </div>

              {/* 컨텐츠 */}
              <p className="mbs-3 text-sm">텍스트 등록</p>
              
              {/* 이미지 영역 */}
              <div className="relative w-full h-60 rounded-2xl mbs-3">
                <Image 
                  src={'/flower-pot.png'}
                  alt="다이어리 등록 이미지"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}