import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { useContext } from "react";
import { observer } from "mobx-react-lite";
import Home from "./pages/Home";
import ProductDetail from "./pages/ProductDetail";
import CartPage from "./pages/CartPage";
import ProductContext from "./context/ProductContext";

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <header className="bg-white shadow-sm p-4">
            <div className="max-w-6xl mx-auto flex justify-between items-center">
                <h1 className="text-xl font-bold text-blue-600">Sembark Store</h1>
                <nav className="space-x-4">
                    <Link to="/" className="text-gray-600 hover:text-blue-600">Home</Link>
                    <Link to="/cart" className="text-gray-600 hover:text-blue-600">Cart</Link>
                </nav>
            </div>
        </header>
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/product/:id/details" element={<ProductDetail />} />
            <Route path="/cart" element={<CartPage />} />
          </Routes>
        </main>
        <footer className="bg-white border-t p-4 mt-auto">
            <CartFooter />
        </footer>
      </div>
    </Router>
  );
}

const CartFooter = observer(() => {
    const context = useContext(ProductContext);
    if (!context) return null;
    const { cartStore } = context;

    return (
        <div className="flex justify-between items-center max-w-4xl mx-auto px-4">
            <p className="text-sm text-gray-500">© 2026 Sembark Store</p>
            <div className="flex gap-6 items-center">
                <p className="font-medium">Items: {cartStore.totalItems}</p>
                <p className="font-bold text-lg">Total: ${cartStore.totalPrice}</p>
            </div>
        </div>
    );
});

export default App;
