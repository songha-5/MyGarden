interface HeaderProps {
  title: string
  subTitle?: string
  subTitlePC?: string
}

export default function Header({ title, subTitle, subTitlePC }: HeaderProps) {
  return (
    <header className="flex flex-col border-b border-gray-100 bg-white px-7 pbs-12 pbe-3 md:px-10 md:pbs-10 md:pbe-6 md:border-none md:bg-gray-300">
      <h2 className="order-2 text-2xl font-medium md:text-3xl md:font-bold">{title}</h2>
      <strong className="md:hidden flex order-1 text-sm font-light text-gray-400">{subTitle}</strong>
      <strong className="md:flex hidden order-3 text-gray-400 text-md font-light mbs-2">{subTitlePC}</strong>
    </header>
  )
}