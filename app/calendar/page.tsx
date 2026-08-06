import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import CalendarList from "../_components/calendar/CalendarList";
import { faCalendar } from "@fortawesome/free-solid-svg-icons";
import CalendarCard from "../_components/card/CalendarCard";

export default function Calendar() {
  return (
    <div className="flex flex-col w-full h-full relative p-5 min-h-0">
      {/* 달력 */}
      <div className="h-140 shrink-0">
        <CalendarList />
      </div>

      <div className="flex flex-col mbs-10 min-h-0">
        <h2 className="text-xl font-bold shrink-0">
          <FontAwesomeIcon icon={faCalendar} className="text-blue-700 me-2" />
          X월 X일의 기록
        </h2>

        {/* 카드 */}
        <div className="flex-1 md:overflow-y-scroll">
          <CalendarCard />
        </div>
      </div>
    </div>
  )
}