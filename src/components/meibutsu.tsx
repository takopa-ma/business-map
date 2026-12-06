import meibutu from '../data/Meibutu.json';
import cityMeibutu from '../data/CityMeibutu.json';
import { useEffect, useState } from 'react';

type LatLngProps = {
  latlng: { lat: number; lng: number } | null;
};
const Meibutsu = ({ latlng }: LatLngProps) => {
  const [nameid, setNameId] = useState<string | null>(null);
  const meibutsu = meibutu.find((found) => found.name === nameid);

  const [city, setCity] = useState<string | null>(null);
  const cityMeibutsu = cityMeibutu.find((found) =>
    city?.startsWith(found.name),
  );
  useEffect(() => {
    const result = async () => {
      if (latlng === null) {
        return;
      }
      try {
        const res = await fetch(
          ` https://geoapi.heartrails.com/api/json?method=searchByGeoLocation&x=${latlng?.lng}&y=${latlng?.lat}`,
        );
        if (!res.ok) {
          throw new Error('住所取得失敗');
        }
        const data = await res.json();
        setNameId(data.response?.location?.[0]?.prefecture);
        setCity(data.response?.location?.[0]?.city);
        console.log(data);
      } catch (error) {
        console.error('エラー', error);
      }
    };
    result();
  }, [latlng]);
  return (
    <div className="border">
      {/* 地域の名物 */}
      <h1 className="border   m-4 flex  justify-center font-medium text-3xl">
        {meibutsu?.name}
        {cityMeibutsu?.name}
      </h1>
      <label htmlFor="meibutsu" className="justify-center p-5 text-2xl">
        名物とお酒
      </label>
      <p
        id="meibutsu"
        className="border justify-center h-10- text-2xl m-4
      "
      >
        ・{meibutsu?.specialties.join('・')}
        <br />
      </p>
      <p
        className="border justify-center h-10- text-2xl m-4
      "
      >
        {meibutsu?.sakes.join('・')}
      </p>
      <p
        className="border justify-center h-10- text-2xl m-4
      "
      >
        ・{cityMeibutsu?.specialties.join('・')}
      </p>
      <p className="text-xs text-gray-500">
        出典：「位置参照情報ダウンロードサービス」（国土交通省）を加工して作成
      </p>
    </div>
  );
};
export default Meibutsu;
