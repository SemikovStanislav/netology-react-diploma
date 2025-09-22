// src/features/top-sales/model/useTopSales.ts
import { useEffect, useState } from "react";
import { type Product, mapProduct } from "@/entities/Product";
import { TopSalesApi } from "../api";

export function useTopSales() {
    const [data, setData] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<unknown>(null);

    useEffect(() => {
        const c = new AbortController();
        setLoading(true);

        TopSalesApi.list(c.signal)
            .then((list) => setData(list.map(mapProduct)))
            .catch((e) => {
                if ((e as any).name !== "AbortError") setError(e);
            })
            .finally(() => setLoading(false));

        return () => c.abort();
    }, []);

    return { data, loading, error };
}
