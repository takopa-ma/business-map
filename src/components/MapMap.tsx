import 'leaflet/dist/leaflet.css';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { divIcon, latLng } from 'leaflet';
import type { MyLab, Visit } from '../types';

const caricon = divIcon({
  html: '<span class="text-2xl">🚙</span>',
  className: '',
});
const homeicon = divIcon({
  html: '<span class="text-2xl">🏠</span>',
  className: '',
});

type Housprops = {
  hous: MyLab;
  visits: Visit[];
  onDelete: (id: string) => void;
  onEdit: (id: string) => void;
  onSet: (lat: number, lng: number) => void;
};

const MapMap = ({ hous, visits, onDelete, onEdit, onSet }: Housprops) => {
  const myhome = latLng(hous.lat, hous.lng);

  const gettotal = visits.reduce(
    (sum, visit) => sum + myhome.distanceTo(visit),
    0,
  );
  const mapTotal = (lat: number, lng: number) => {
    const visitpoint = latLng(lat, lng);
    const visittotal = myhome.distanceTo(visitpoint);

    return (visittotal / 1000).toFixed(1);
  };
  // const total = gettotal.toFixed(1);
  // console.log(total);

  return (
    <div>
      <MapContainer
        center={[hous.lat, hous.lng]}
        zoom={9}
        className="h-200 w-full border-5 "
      >
        <Marker position={[hous.lat, hous.lng]} icon={homeicon}>
          <Popup>{hous.name}</Popup>
        </Marker>
        {visits.map((visit) => (
          <Marker
            icon={caricon}
            key={visit.id}
            position={[visit.lat, visit.lng]}
            eventHandlers={{
              click: () => {
                onSet(visit.lat, visit.lng);
              },
            }}
          >
            <Popup>
              <p>{mapTotal(visit.lat, visit.lng)}km</p>

              {visit.name}
              <p>{visit.comment}</p>
              <button
                className="border  m-1"
                type="button"
                onClick={() => onDelete(visit.id)}
              >
                削除
              </button>
              <button
                type="button"
                className="border "
                onClick={() => onEdit(visit.id)}
              >
                コメント編集
              </button>
            </Popup>
          </Marker>
        ))}
        <TileLayer
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution="&copy; OpenStreetMap contributors"
        />
      </MapContainer>
      <p>合計{(gettotal / 1000).toFixed(1)}km</p>
    </div>
  );
};

export default MapMap;
