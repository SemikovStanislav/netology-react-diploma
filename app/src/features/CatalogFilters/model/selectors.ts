import type { RootState } from '@/app/store';

export const selectQuery = (s: RootState) => s.catalogFilters.query;
export const selectCategoryId = (s: RootState) => s.catalogFilters.categoryId;
