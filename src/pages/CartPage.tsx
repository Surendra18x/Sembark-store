import { useContext } from "react";
import ProductContext from "../context/ProductContext";
import { observer } from "mobx-react-lite";
import { Link } from "react-router-dom";

const CartPage = observer(() => {
    const context = useContext(ProductContext);

    if (!context) return <div>Loading...</div>;

    const { cartStore } = context;

    return (
        <div className="p-8 max-w-2xl mx-auto">
            <h1 className="text-2xl font-bold mb-6">Your Cart</h1>
            {cartStore.items.length === 0 ? (
                <div className="text-center">
                    <p className="mb-4">Your cart is empty.</p>
                    <Link to="/" className="text-blue-500 underline">Start shopping</Link>
                </div>
            ) : (
                <div className="space-y-4">
                    {cartStore.items.map((item, index) => (
                        <div key={`${item.id}-${index}`} className="flex items-center justify-between border-b pb-4">
                            <div className="flex items-center gap-4">
                                <img src={item.images[0]} alt={item.title} className="w-16 h-16 object-cover rounded" />
                                <div>
                                    <h3 className="font-semibold">{item.title}</h3>
                                    <p className="text-gray-500">${item.price}</p>
                                </div>
                            </div>
                            <button 
                                onClick={() => cartStore.removeFromCart(item.id)}
                                className="text-red-500 hover:text-red-700"
                            >
                                Remove
                            </button>
                        </div>
                    ))}
                    <div className="pt-4 mt-6 border-t flex justify-between items-center">
                        <span className="text-xl font-bold">Total:</span>
                        <span className="text-xl font-bold text-green-600">${cartStore.totalPrice}</span>
                    </div>
                </div>
            )}
        </div>
    );
});

export default CartPage;
