import { getJSON } from "@/shared/api/http";
import {type ProductDetailDTO, type ProductDTO} from "./model";

export const ProductApi = {
    list(
        categoryId?: number | null,
        offset?: number | null,
        q?: string,
        signal?: AbortSignal
    ) {
        const params = new URLSearchParams();

        if (categoryId != null) params.set("categoryId", String(categoryId));
        if (offset != null) params.set("offset", String(offset));
        if (q && q.trim() !== "") params.set("q", q.trim());

        const query = params.toString();
        const url = query ? `/api/items?${query}` : "/api/items";

        return getJSON<ProductDTO[]>(url, signal);
    },
    detail(
        productId: string,
        signal?: AbortSignal
    ) {
        const url = `/api/items/${productId}`;

        return getJSON<ProductDetailDTO>(url, signal)
    }
};
