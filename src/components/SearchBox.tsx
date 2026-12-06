type SearchProps = {
  searchText: string;
  onSearchTextChange: (value: string) => void;
};

const SearchBox = ({ searchText, onSearchTextChange }: SearchProps) => {
  return (
    <div>
      <label htmlFor="search">住所・駅名</label>
      <input
        className="border"
        id="search"
        type="text"
        value={searchText}
        onChange={(e) => onSearchTextChange(e.target.value)}
      />
    </div>
  );
};
export default SearchBox;
