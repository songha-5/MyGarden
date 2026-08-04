import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import CalendarList from "../_components/calendar/CalendarList";
import { faCalendar } from "@fortawesome/free-solid-svg-icons";
import CalendarCard from "../_components/card/CalendarCard";

export default function Calendar() {
  return (
    <div className="flex flex-col w-full h-full border relative p-5">
      {/* 달력 */}
      <div className="h-140">
        <CalendarList />
      </div>

      <div className="mbs-10">
        <h2 className="text-xl font-bold">
          <FontAwesomeIcon icon={faCalendar} className="text-blue-700 me-2" />
          X월 X일의 기록
        </h2>

        {/* 카드 */}
        <CalendarCard />
      </div>
    </div>
  )
}