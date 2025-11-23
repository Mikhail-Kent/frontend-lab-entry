import { FC, ReactNode } from 'react';

interface SearchBoxProps {
  value: string;
  onChange: (value: string) => void;
}

const SearchBox: FC<SearchBoxProps> = ({ value, onChange }) => {
  return (
    <div className="search-box">
      <label htmlFor="search-input">Поиск</label>
      <input
        id="search-input"
        type="text"
        placeholder="Введите имя..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="search-input"
      />
    </div>
  );
};

export default SearchBox;
