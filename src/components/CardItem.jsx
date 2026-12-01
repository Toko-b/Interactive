const CardItem = ({ cardData }) => {
    return (
        <div className="bg-slate-500 rounded-2xl shadow-md flex flex-col justify-between 
        hover:shadow-xl transition-all duration-300 p-4">
            <div className="w-full h-48 flex items-center justify-center">
                <img src={cardData.image} alt={cardData.title} className="max-h-full object-contain hover:scale-105 transition duration-300" />
            </div>
            <div className="flex flex-col grow justify-between p-4">
                <span className="text-xs uppercase text-sky-400 font-semibold">{cardData.category}</span>
                <h3 className="text-sm text-slate-100 my-2 font-semibold">{cardData.title}</h3>
            </div>
            <div className="flex items-center justify-between mt-2 pt-2">
                <span className="text-sky-400 font-semibold">${cardData.price}</span>
                <span className="text-amber-400">⭐{cardData.rating?.rate}</span>
            </div>
        </div>
    )
}

export default CardItem;