import { getJSON } from "@/shared/api/http";
import { type CategoryDTO } from "./model";

export const CategoryApi = {
    list(signal?: AbortSignal) {
        return getJSON<CategoryDTO[]>("/api/categories", signal);
    },
};
