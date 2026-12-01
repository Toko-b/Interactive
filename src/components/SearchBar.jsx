const SearchBar = ({searchQuery, onSearchChange}) => {
  return (
    <div className="max-w-md mx-auto mt-6 relative">
      <input type="text"
        placeholder="Search Items..."
        value={searchQuery}
        onChange={(e) => onSearchChange(e.target.value)}
        className="bg-slate-800 w-full py-2 pl-3 pr-9 rounded-md placeholder:font-semibold" />
      {searchQuery && (
        <button type="button"
          onClick={() => onSearchChange('')}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200 text-sm cursor-pointer"
         >
      X
    </button>
  )
}
    </div >
  )
}

export default SearchBar;