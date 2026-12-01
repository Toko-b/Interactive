function NavBar({ category = [], selectedCategory, onSelectCategory }) {
    return (
        <>
            <nav className="flex justify-center gap-10 items-center flex-wrap">
                {category.map((val) => {
                    const isActive = val === selectedCategory;
                    return (
                        <button key={val} onClick={() => {onSelectCategory(val)}} className={`px-4 py-2 rounded-xl 
                        text-sm font-semibold capitalize 
                        transition-all cursor cursor-pointer 
                        ${isActive ? 'bg-sky-500 text-white shadow-lg shadow-sky-500/30 scale-105'
                         : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700 hover:text-white'}`}>
                            {val}
                        </button>
                    )
                })}
            </nav>
        </>
    )
}

export default NavBar;