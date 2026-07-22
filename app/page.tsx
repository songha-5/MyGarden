import Header from "./_components/header/Header";
import Navigation from "./_components/navigation/Navigation";

export default function Home() {
  return (
    <div className="flex h-full md:flex-row">
      <Navigation className="w-72"/>

      <div className="flex flex-col flex-1">
        <Header title="My Collections" subTitle="Hello, Plant Lover 👋" subTitlePC="나의 사랑스러운 반려식물들을 관리하세요."/>
        <div className="flex-1 border">
          asd
        </div>
      </div>
    </div>
  );
}
