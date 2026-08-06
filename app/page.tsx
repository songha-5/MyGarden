import PlantCard from "./_components/card/PlantCard";
import NoData from "./_components/noData/NoData";

const plantList = [
  { id: '112', user_id: '1k1', type: '알로카사', cycle: 2, thumbnail: '/flower-pot.png', name: '식물이', last_water_at: '2024.2.23', created_at: '2045.2.45' },
  { id: '11222', user_id: '1k1', type: '알로카사', cycle: 2, thumbnail: '', name: '식물이4일', last_water_at: '2024.2.23', created_at: '2045.2.45' },
  { id: '11442', user_id: '1k1', type: '알로카사', cycle: 2, thumbnail: '/flower-pot.png', name: '식물이1일', last_water_at: '2024.2.23', created_at: '2045.2.45' },
]


export default function Home() {
  return (
    <div className="flex items-start flex-1">
      {/* <div className="flex flex-1 h-full justify-center">
        <NoData type="plant" />
      </div> */}

      <PlantCard data={plantList} />
    </div>
  );
}
