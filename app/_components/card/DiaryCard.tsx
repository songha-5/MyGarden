export default function DiaryCard() {
  return (
    <div className="flex">
      {/* 아이콘 */}
      <div className="relative mbs-5">
        <i className="inline-block w-4 h-4 bg-blue-700 rounded-full border-3 border-blue-400"></i>
        <div className="absolute top-6 bottom-0 left-2 h-[calc(100%+12px)] border-l border-[#E5E7EB]"></div>
      </div>

      <div className="border border-gray-100 shadow-xs rounded-3xl ms-4 p-5 w-full bg-white">
        {/* 카드 */}
        <DiaryCard />
      </div>
    </div>

  )
}