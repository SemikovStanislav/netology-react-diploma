import { configureStore } from '@reduxjs/toolkit';
import { catalogFiltersReducer } from "@/features/CatalogFilters/model";
import { cartReducer } from "@/features/Cart/model"

export const store = configureStore({
    reducer: {
        catalogFilters: catalogFiltersReducer,
        cart: cartReducer,
    },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
