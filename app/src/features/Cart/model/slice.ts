import { createSlice, type PayloadAction } from "@reduxjs/toolkit"

export interface CartItem {
    id: number
    title: string
    size: string
    price: number
    quantity: number
}

interface CartState {
    items: CartItem[]
}

const initialState: CartState = {
    items: [],
}

const cartSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {
        addItem: (state, action: PayloadAction<CartItem>) => {
            const item = action.payload
            const existing = state.items.find(i => i.id === item.id && i.size === item.size)
            if (existing) {
                existing.quantity += item.quantity
            } else {
                state.items.push(item)
            }
        },
        removeItem: (state, action: PayloadAction<{ id: number; size: string }>) => {
            state.items = state.items.filter(
                i => !(i.id === action.payload.id && i.size === action.payload.size)
            )
        },
        clearCart: (state) => {
            state.items = []
        },
    },
})

export const { addItem, removeItem, clearCart } = cartSlice.actions
export default cartSlice.reducer
