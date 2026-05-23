import { createContext } from "react";
import type {ProductContextType } from "../types/productContextType.types";


const ProductContext = createContext<ProductContextType|null>(null);


export default ProductContext