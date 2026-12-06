type TextInputProps = {
  name: string;
  lat: string;
  lng: string;
  onNameChange: (value: string) => void;
  onLatChange: (value: string) => void;
  onLngChange: (value: string) => void;
};

const TextInput = ({
  lng,
  lat,
  name,
  onNameChange,
  onLatChange,
  onLngChange,
}: TextInputProps) => {
  return (
    <div className=" flex-col items-stretch w-full gap-2 rounded px-2 flex">
      <input
        placeholder="タイトルを入れて"
        className="h-10 border m-1"
        type="text"
        value={name}
        onChange={(e) => onNameChange(e.target.value)}
      />
      <input
        placeholder="緯度入れて"
        className="h-10 border m-1"
        type="text"
        value={lat}
        onChange={(e) => onLatChange(e.target.value)}
      />
      <input
        placeholder="経度入れて"
        className="h-10 border m-1"
        type="text"
        value={lng}
        onChange={(e) => onLngChange(e.target.value)}
      />
    </div>
  );
};

export default TextInput;
