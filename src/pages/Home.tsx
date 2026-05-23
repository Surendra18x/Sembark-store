import { useContext } from "react";
import CardList from "../components/CardList";
import ProductContext from "../context/ProductContext";

const Home = () => {
    const context = useContext(ProductContext);

    if (!context) return null;

    const { categories, fetchProducts } = context;

    return (
        <div className="p-4">
            <div className="mb-6 flex flex-wrap gap-2 items-center">
                <span className="font-semibold mr-2">Filter by Category:</span>
                <button 
                    onClick={() => fetchProducts()}
                    className="px-4 py-2 bg-gray-200 rounded-full hover:bg-gray-300 transition"
                >
                    All
                </button>
                {categories.slice(0, 5).map(cat => (
                    <button 
                        key={cat.id}
                        onClick={() => fetchProducts(cat.id)}
                        className="px-4 py-2 bg-gray-200 rounded-full hover:bg-gray-300 transition"
                    >
                        {cat.name}
                    </button>
                ))}
            </div>
            <CardList />
        </div>
    );
};

export default Home;
