'use client'

import { ko } from "date-fns/locale";
import { useState } from "react";
import { DayPicker } from "react-day-picker";

export default function CalendarList() {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date())

  return (
    <DayPicker 
      mode="single"
      selected={selectedDate}
      onSelect={setSelectedDate}
      showOutsideDays={false}
      locale={ko}
      modifiersClassNames={{
        selected: 'text-white rounded-full font-bold',
        today: 'text-green-600 font-bold',
        outside: 'invisible',
        head_cell: 'text-gray-400 font-medium pb-2',
        nav_button: 'hover:bg-gray-100 rounded-full p-1 transition-all'
      }}

      classNames={{
        months: 'relative flex flex-col h-full w-full',
        month: 'h-full flex flex-col',
        // 전체 박스
        root: 'border w-full h-full rounded-3xl items-center flex justify-center border-gray-100 bg-white p-4 shadow-xs',
        // 년/월 글자
        month_caption: 'text-lg font-bold w-full text-center content-center h-10',
        // 좌우 화살표
        nav: 'flex items-center justify-between absolute top-0 left-1/2 -translate-x-1/2 w-full px-4',
        button_next: 'p-1 bg-gray-100 rounded-full hover:fill-black-base fill-gray-400 cursor-pointer transition-all',
        button_previous: 'p-1 bg-gray-100 rounded-full hover:fill-black-base fill-gray-400 cursor-pointer transition-all',
        // 달 전체 크기
        month_grid: 'mbs-3 w-full flex-1 border-spacing-1 border-separate',
        // 주
        week: 'text-center text-sm',
        weekday: 'text-sm',
        // 일
        day: 'p-0 h-[1px] group',
        day_button: 'block w-full h-full bg-[#F9FAFB] rounded-2xl cursor-pointer group-aria-selected:bg-black-base transition-all group-aria-selected:shadow-sm',
      }}
    />
  )
}