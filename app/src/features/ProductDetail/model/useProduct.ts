
import {useEffect, useState} from "react";
import {ProductApi, type ProductDetail, mapProductDetail} from "@/entities/Product";

export function useProduct(productId: string | undefined) {
    const [data, setData] = useState<ProductDetail>();
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<unknown>(null);

    useEffect(() => {
        if (productId) {
            const c = new AbortController();
            setLoading(true);

            ProductApi.detail(productId, c.signal)
                .then((result) => {
                    setData(mapProductDetail(result))
                })
                .catch((e) => {
                    if ((e as any).name !== "AbortError") setError(e);
                })
                .finally(() => setLoading(false));

            return () => c.abort();
        }
    }, [productId])

    return {data, loading, error};
}