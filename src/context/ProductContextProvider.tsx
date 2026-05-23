import { useState, useEffect, useCallback } from "react";
import ProductContext from "./ProductContext";
import type { ChildrenType } from "../types/childrenType.types";
import { getProducts, getCategories } from "../api/ProductApi";
import type { ProductType } from "../types/product.types";
import { cartStore } from "./CartStore";

const ProductContextProvider = ({ children }: ChildrenType) => {
    const [products, setProducts] = useState<ProductType[]>([])
    const [categories, setCategories] = useState<any[]>([])
    const [loading, setLoading] = useState<boolean>(false)

    const fetchProducts = useCallback(async (categoryId?: number) => {
        try {
            setLoading(true)
            const data = await getProducts(categoryId);
            setProducts(data)
            console.log("feteched products successfully")
        } catch (error) {
            console.error(error)
        } finally {
            setLoading(false)
        }
    }, [])

    useEffect(() => {
        fetchProducts();
        const fetchCats = async () => {
            const cats = await getCategories();
            setCategories(cats);
        }
        fetchCats();
    }, [fetchProducts])

    return (
        <ProductContext.Provider value={{ products, loading, cartStore, categories, fetchProducts }}>
            {children}
        </ProductContext.Provider>
    )
}

export default ProductContextProvider