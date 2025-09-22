import { getJSON } from "@/shared/api/http";
import { type ProductDTO } from "./model";

export const ProductApi = {
    list(categoryId?: number | null, offset?: number | null, signal?: AbortSignal) {
        const params = new URLSearchParams(
            Object.entries({ categoryId, offset })
                .filter(([_, v]) => v != null)
                .map(([k, v]) => [k, String(v!)]),
        );

        const query = params.toString();
        const url = query ? `/api/items?${query}` : "/api/items";

        return getJSON<ProductDTO[]>(url, signal);
    },
};
