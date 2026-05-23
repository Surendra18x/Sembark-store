import { useContext } from "react"
import ProductContext from "../context/ProductContext"
import Card from "./Card";

const CardList = () => {
    const productContext = useContext(ProductContext);

    if (!productContext) {
        return <div className="p-10 text-center">Loading product data...</div>;
    }

    const { products, loading } = productContext;

    if (loading) {
        return <div className="p-10 text-center text-2xl">Loading products...</div>;
    }

    return(
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 p-4">
            {products.map((product) => (
                <Card 
                    key={product.id}
                    id={product.id}
                    title={product.title} 
                    price={product.price} 
                    imgUrl={product.images[0]} 
                    type={product.description.substring(0, 30) + "..."}
                />  
            ))}
        </div>
    )
}
export default CardList