import { BASE_URL } from "../constants/constants";
import type { ProductType } from "../types/product.types";

export const getProducts = async (categoryId?: number): Promise<ProductType[]> => {
    const url = categoryId ? `${BASE_URL}?categoryId=${categoryId}` : BASE_URL;
    const data = await fetch(url);
    const json = await data.json();
    return json;
};

export const getCategories = async (): Promise<any[]> => {
    const data = await fetch("https://api.escuelajs.co/api/v1/categories");
    const json = await data.json();
    return json;
};

export default getProducts;