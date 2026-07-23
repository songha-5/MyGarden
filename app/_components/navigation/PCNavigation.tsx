'use client'

import { faLeaf } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { IconProp } from "@fortawesome/fontawesome-svg-core";
import Link from "next/link";
import { usePathname } from "next/navigation";
import NaviPCButton from "../button/NaviPCButton";

interface menu {
  title: string
  icon: IconProp
  url: string
}

interface NavigationProps {
  menu?: menu[]
}

export default function PCNavigation({ menu }: NavigationProps) {
  const pathname = usePathname()

  return (
    <nav className={`flex-col bg-white p-8 hidden md:flex w-74 shadow-sm border-r border-gray-100`}>
     <h1 className="text-2xl font-bold flex mbe-10 items-center">
        <FontAwesomeIcon icon={faLeaf} aria-hidden="true" width={30} className="text-green-500" />
        <span className="ms-2">My Garden</span>
      </h1>

      <ul className="flex flex-col text-gray-500 flex-1 gap-3">
        {menu?.map((item) => {
          const currentPathname = pathname === item.url

          return (
            <li key={item.title} className="">
              <Link
                href={item.url}
                className={`
                  hover:bg-gray-100 rounded-2xl font-bold cursor-pointer flex px-5 py-4 transition-all items-center
                 
                  ${currentPathname ? 'text-green-800 bg-green-400 hover:bg-green-400' : 'bg-white'}
                `}>
                <FontAwesomeIcon icon={item.icon} aria-hidden="true" width={16} className={`${currentPathname ? 'text-green-500' : ''}`}/>
                <span className="ms-3">{item.title}</span>
              </Link>
            </li>
          )
        })}
      </ul>

     <NaviPCButton />
    </nav>
  )
}