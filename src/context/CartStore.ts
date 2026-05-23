import { makeAutoObservable } from "mobx";
import type { ProductType } from "../types/product.types";

class CartStore {
    items: ProductType[] = [];

    constructor() {
        makeAutoObservable(this);
        this.loadCart();
    }

    addToCart(product: ProductType) {
        this.items.push(product);
        this.saveCart();
    }

    removeFromCart(id: number) {
        this.items = this.items.filter(item => item.id !== id);
        this.saveCart();
    }

    get totalItems() {
        return this.items.length;
    }

    get totalPrice() {
        return this.items.reduce((sum, item) => sum + item.price, 0);
    }

    saveCart() {
        localStorage.setItem("cart", JSON.stringify(this.items));
    }

    loadCart() {
        const saved = localStorage.getItem("cart");
        if (saved) {
            this.items = JSON.parse(saved);
        }
    }
}

export const cartStore = new CartStore();
