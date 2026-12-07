import { useState } from 'react';
import type { MyLab, Draft, Visit } from './types';
import TextInput from './components/TextInput';
import MapMap from './components/MapMap';
import Meibutsu from './components/meibutsu';
const mycafe: MyLab = {
  name: '拠点',
  lat: 35.2785,
  lng: 139.6701,
};
const visits: Visit[] = [
  {
    id: '1',
    name: '京都',
    lat: 35.0,
    lng: 135.74,
    comment: '観光',
  },
  { id: '2', name: '北海道', lat: 43.16, lng: 141.5, comment: '旅行' },
  // {
  //   id: '',
  //   name: '',
  //   lat: 0,
  //   lng: 0,
  //   comment: '',
  // },
];

const App = () => {
  const [place, setplace] = useState<Visit[]>(() => {
    const seved1 = localStorage.getItem('places');
    if (seved1 === null) {
      return visits;
    }
    try {
      return JSON.parse(seved1);
    } catch {
      return visits;
    }
  });
  const [latlng, setLatLng] = useState<{ lat: number; lng: number } | null>(
    null,
  );
  const [note, setNote] = useState<{ name: string; comment: string }>({
    name: '',
    comment: '',
  });
  const [hous, setHous] = useState<MyLab>(() => {
    const seved = localStorage.getItem('setHous');

    if (seved === null) {
      return mycafe;
    }
    try {
      return JSON.parse(seved);
    } catch {
      return mycafe;
    }
  });
  const [housdraft, setHousDraft] = useState<Draft>({
    name: hous.name,
    lat: String(hous.lat),
    lng: String(hous.lng),
  });
  const [memo, setMemo] = useState<string | null>(null);

  return (
    <div className="flex ">
      <div className="w-2/3">
        <MapMap
          onSet={(lat, lng) => setLatLng({ lat: lat, lng: lng })}
          hous={hous}
          visits={place}
          onDelete={(id) => {
            const placedelet = place.filter((visits) => visits.id !== id);
            setplace(placedelet);
            localStorage.setItem('places', JSON.stringify(placedelet));
          }}
          onEdit={(id) => {
            const newcomment = window.prompt(
              '新しいコメント',
              'コメント入れて',
            );
            if (newcomment === null) {
              return;
            }
            const editedPlaces = place.map((edit) =>
              edit.id === id ? { ...edit, comment: newcomment } : edit,
            );
            setplace(editedPlaces);
            localStorage.setItem('places', JSON.stringify(editedPlaces));
          }}
        />
        {/* <SearchBox
          searchText={search}
          onSearchTextChange={(value) => setSearch(search?.value)}
        /> */}
        {memo && <p className="text-pink-500">{memo}</p>}
        <p className="text-xs text-gray-500">
          出典：「位置参照情報ダウンロードサービス」（国土交通省）を加工して作成
        </p>
      </div>
      <div className="w-1/3 px-2 gap-2 flex-col flex">
        <Meibutsu latlng={latlng} />
        <button
          className="border-4 m-2 text-center bg-blue-500  hover:bg-blue-700 text-white rounded-lg py-2 cursor-pointer"
          onClick={() => {
            const houslat = Number(housdraft.lat);
            const houslng = Number(housdraft.lng);
            if (
              Number.isNaN(houslat) ||
              Number.isNaN(houslng) ||
              housdraft.lat.trim() === '' ||
              housdraft.lng.trim() === ''
            ) {
              setMemo('緯度と経度に数字を入れてください');

              return;
            }
            const newHous = {
              lat: houslat,
              lng: houslng,
              name: housdraft.name,
            };

            // console.log(setHous);
            // console.log(JSON.stringify(newHous));
            setHous(newHous);
            setMemo(null);
            localStorage.setItem('setHous', JSON.stringify(newHous));
          }}
        >
          登録
        </button>
        <TextInput
          name={housdraft.name}
          lat={housdraft.lat}
          lng={housdraft.lng}
          onNameChange={(value) => setHousDraft({ ...housdraft, name: value })}
          onLngChange={(value) => setHousDraft({ ...housdraft, lng: value })}
          onLatChange={(value) => setHousDraft({ ...housdraft, lat: value })}
        />
        <label htmlFor="name">名前</label>
        <input
          id="name"
          className="border-2 w-full h-15 "
          type="text"
          value={note.name}
          onChange={(e) => setNote({ ...note, name: e.target.value })}
        />
        <label htmlFor="comment">コメント</label>
        <input
          id="comment"
          className="border-2 w-full h-25"
          type="text"
          value={note.comment}
          onChange={(e) => setNote({ ...note, comment: e.target.value })}
        />
        <button
          className="border-4 m-2 text-center bg-green-500  hover:bg-green-700 text-white rounded-lg py-2 cursor-pointer "
          onClick={() => {
            setMemo(null);
            navigator.geolocation.getCurrentPosition((pos) => {
              const latitude = pos.coords.latitude;
              const longitude = pos.coords.longitude;
              setLatLng({ lat: latitude, lng: longitude });

              if (note.name.trim() === '' || note.comment.trim() === '') {
                setMemo('名前とコメント書いてね');
                return;
              }

              const newplace = {
                id: String(Date.now()),
                name: note.name,
                lat: latitude,
                lng: longitude,
                comment: note.comment,
              };
              setplace([...place, newplace]);
              setNote({ name: '', comment: '' });
              const places = [...place, newplace];
              localStorage.setItem('places', JSON.stringify(places));
            });
          }}
        >
          現在地
        </button>
      </div>
    </div>
  );
};

export default App;
