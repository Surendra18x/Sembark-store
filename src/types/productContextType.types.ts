import type { ProductType } from "./product.types";
import { cartStore } from "../context/CartStore";

export interface ProductContextType {
    products: ProductType[];
    categories: any[];
    loading: boolean | null;
    cartStore: typeof cartStore;
    fetchProducts: (categoryId?: number) => Promise<void>;
}