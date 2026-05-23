import type { CardType } from "../types/cardType.types"
import { Link } from "react-router-dom"

const Card = ({imgUrl,title,price,type,id}:CardType & {id: number}) => {
    return(
        <Link 
            to={`/product/${id}/details`} 
            className="block bg-white rounded-lg shadow-sm hover:shadow-md transition p-3 m-2 border border-gray-100"
            style={{ minHeight: '320px' }}
        >
            <div className="aspect-square overflow-hidden rounded-md mb-3" style={{ borderRadius: '8px' }}>
                <img src={imgUrl} alt={title} className="w-full h-full object-cover" />
            </div>
            <div>
                <h2 className="text-lg font-semibold truncate" style={{ marginBottom: '4px' }}>{title}</h2>
                <div className="flex justify-between items-center mt-2">
                    <p className="text-green-600 font-bold" style={{ fontSize: '1.1rem' }}>${price}</p>
                    <span className="text-xs text-gray-400">{type}</span>
                </div>
            </div>
        </Link>
    )
}

export default Card