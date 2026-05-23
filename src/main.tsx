import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import ProductContextProvider from './context/ProductContextProvider.tsx'

createRoot(document.getElementById('root')!).render(
    <ProductContextProvider>
    <App />
    </ProductContextProvider>
)
