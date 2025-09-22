import { getJSON } from "@/shared/api/http";
import { type ProductDTO } from "@/entities/Product";

export const TopSalesApi = {
    list(signal?: AbortSignal) {
        return getJSON<ProductDTO[]>("/api/top-sales", signal);
    },
};
