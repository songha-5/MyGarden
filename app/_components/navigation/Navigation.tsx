import { faCalendarDays, faHouse, faTimeline } from "@fortawesome/free-solid-svg-icons";
import MoblieNavigation from "./MobileNavigation";
import PCNavigation from "./PCNavigation";

export default function Navigation() {
  const menuTitlePC = [
    { title: "컬렉션 홈", icon: faHouse, url: '/' },
    { title: "물주기 달력", icon: faCalendarDays, url: '/calendar' },
    { title: "다이어리", icon: faTimeline, url: '/diary'},
  ]

  const menuTitleMO = [
    { title: "Home", icon: faHouse, url: '/' },
    { title: "Calendar", icon: faCalendarDays, url: '/calendar' },
    { title: "Diary", icon: faTimeline, url: '/diary' }
  ]

  return (
    <>
      <PCNavigation menu={menuTitlePC} />
      <MoblieNavigation menu={menuTitleMO} />
    </>
  )
}