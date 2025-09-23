import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export type CatalogFiltersState = {
    query: string;
    categoryId: number | null;
};

const initialState: CatalogFiltersState = {
    query: '',
    categoryId: null,
};

const slice = createSlice({
    name: 'catalogFilters',
    initialState,
    reducers: {
        setQuery: (s, a: PayloadAction<string>) => { s.query = a.payload; },
        clearQuery: (s) => { s.query = ''; },

        setCategory: (s, a: PayloadAction<number | null>) => { s.categoryId = a.payload; },
        clearCategory: (s) => { s.categoryId = null; },
    },
});

export const { setQuery, clearQuery, setCategory, clearCategory } = slice.actions;
export default slice.reducer;
