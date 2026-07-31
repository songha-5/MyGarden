import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faDroplet, faSeedling, faTrash } from "@fortawesome/free-solid-svg-icons";
import Image from "next/image";

interface data {
  id: string
  user_id: string
  name: string
  type: string
  cycle: number
  thumbnail: string
  last_water_at: string
  created_at: string
}

interface PlantCardProps {
  data: data[]
}

export default function PlantCard({ data }: PlantCardProps) {
  return (
    <ul className="flex justify-start gap-4 px-10 flex-wrap">
      
      {data.map((item) => {
        return (
          <li key={item.id} className="rounded-3xl p-4 bg-blue-300 w-80 shadow-lg group relative">
            <button type="button" aria-label={`${item.name}식물 삭제`} className="opacity-0 group-hover:opacity-100 focus:opacity-100 w-8 h-8 rounded-full bg-gray-200 absolute right-6 top-6 z-2 hover:bg-red-600 group/btn cursor-pointer transition-all">
              <FontAwesomeIcon icon={faTrash} className="text-xs text-gray-400 group-hover/btn:text-white" />
            </button>

            <div className="relative rounded-2xl">
              {/* 
                1. D-Day계산 필요함
                last_water_at (2026.12.12) + 3 => 2026.12.15 - 현재날짜 = 남은날짜 

                2. 2일남을때 노란색 / 1일남았을때 빨간색
              */}
              <span className="absolute top-3 left-3 rounded-lg px-2 py-1 z-2 border border-gray-200 bg-white text-xs text-black-base">D-{item.cycle}</span>

              <div className="relative bg-white rounded-2xl w-full h-40">
                <FontAwesomeIcon icon={faSeedling} className="text-gray-400 absolute top-1/2 left-1/2 -translate-x-1/2 -trnaslate-y-1/2 text-4xl" />
                <Image src={'/flower-pot.png'} fill alt={`식물 ${item.name}`} className="object-cover" />
              </div>
            </div>

            <div className="flex mbs-8 items-center">
              <div className="flex-1 min-w-0">
                <p className="text-black-base font-bold text-lg truncate">{item.name}</p>
                <span className="text-blue-700 text-xs font-semibold mb-0.5">{item.cycle}일에 한번 💧</span>
              </div>

              <button type="button" aria-label="물주기 버튼" className="flex items-center justify-center shadow-md w-12 h-12 bg-white rounded-full group-hover:scale-110 cursor-pointer transition-all ms-4 active:scale-90">
                <FontAwesomeIcon icon={faDroplet} className="text-blue-700 text-lg" />
              </button>
            </div>
          </li>
        )
      })}
    </ul>
  )
}