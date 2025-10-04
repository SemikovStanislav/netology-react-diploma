import { type RootState } from "@/app/store"

// Все товары в корзине
export const selectCartItems = (state: RootState) => {
    console.log("state.cart.items", state.cart.items)
    return state.cart.items
}

// Количество позиций (сумма quantity)
export const selectCartCount = (state: RootState) =>
    state.cart.items.reduce((acc, item) => acc + item.quantity, 0)

// Общая сумма
export const selectCartTotal = (state: RootState) =>
    state.cart.items.reduce((acc, item) => acc + item.quantity * item.price, 0)
