import { useParams, Link } from "react-router-dom";
import { useContext } from "react";
import ProductContext from "../context/ProductContext";

const ProductDetail = () => {
    const { id } = useParams();
    const context = useContext(ProductContext);

    if (!context) return <div>Loading...</div>;

    const { products, cartStore } = context;
    const product = products.find(p => p.id === Number(id));

    if (!product) {
        return (
            <div className="p-8">
                <p>Product not found</p>
                <Link to="/" className="text-blue-500">Go Back</Link>
            </div>
        );
    }

    return (
        <div className="p-8 max-w-4xl mx-auto">
            <Link to="/" className="mb-4 inline-block text-blue-500">← Back to Home</Link>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <img src={product.images[0]} alt={product.title} className="w-full rounded-lg shadow-md" />
                <div>
                    <h1 className="text-3xl font-bold mb-2">{product.title}</h1>
                    <p className="text-xl text-green-600 font-semibold mb-4">${product.price}</p>
                    <p className="text-gray-600 mb-6">{product.description}</p>
                    <button 
                        onClick={() => cartStore.addToCart(product)}
                        className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
                    >
                        Add to My Cart
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;
