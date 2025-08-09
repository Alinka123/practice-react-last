import css from "./SearchBox.module.css";

interface SearchBoxPrors {
  value: string;
  onSearch: (textSearch: string) => void;
}

export default function SearchBox({ value, onSearch }: SearchBoxPrors) {
  return (
    <input
      className={css.input}
      type="text"
      placeholder="Search posts"
      value={value}
      onChange={(e) => onSearch(e.target.value)}
    />
  );
}
