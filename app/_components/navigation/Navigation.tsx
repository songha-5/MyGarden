import { faCalendarDays, faHouse, faLeaf, faPlus, faTimeline } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import PCNavigation from "./PCNavigation";

interface NavigationProps {
  className?: string
}

export default function Navigation({ className }: NavigationProps) {
  return (
    <>
      <PCNavigation />
      <nav>
        asd
      </nav>
    </>
  )
}