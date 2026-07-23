'use client'

import { faCalendarDays, faHouse, faTimeline } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import NaviMOButton from "../button/NaviMOButton";
import { IconProp } from "@fortawesome/fontawesome-svg-core";
import { usePathname } from "next/navigation";
import Link from "next/link";

interface menu {
  title: string
  icon: IconProp
  url: string
}

interface NavigationProps {
  menu: menu[]
}

export default function MoblieNavigation({ menu }: NavigationProps) {
  const pathname = usePathname()

  return (
    <nav className="relative order-1 md:hidden h-20 bg-white rounded-tr-2xl rounded-tl-2xl shadow-sm border-gray-100">
      <ul className="flex h-full justify-between items-center p-5 text-gray-500 rounded-2xl">
        {menu.map((item) => {
          const currentPathname = pathname === item.url

          return (
            <li key={item.title}>
              <Link href={item.url} className={`cursor-pointer px-4 py-4 flex flex-col items-center mbs-2 hover:text-green-500 ${currentPathname ? 'text-green-800  hover:text-green-800' : '' }`}>
                <FontAwesomeIcon icon={item.icon} aria-hidden="true" width={16} className={`rounded-2xl px-1 py-0.5 `} />
                <span className={`mbs-1 text-xs px-1 rounded-lg ${currentPathname ? 'bg-green-200' : ''}`}>{item.title}</span>
              </Link>
            </li>
          )
        })}
      </ul>

      <NaviMOButton />
    </nav>
  )
}