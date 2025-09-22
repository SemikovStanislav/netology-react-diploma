import {mapProduct, type Product, ProductApi} from "@/entities/Product";
import {useEffect, useState} from "react";

const PAGE_SIZE = 6;

export const useProducts = (category_id: number | null) => {
    const [data, setData] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<unknown>(null);
    const [offset, setOffset] = useState<number>(PAGE_SIZE);
    const [canLoadMore, setCanLoadMore] = useState<boolean>(true);
    const loadMore = () => {
        setOffset(prev => prev + PAGE_SIZE);
    }

    const setDefault = () => {
        setOffset(PAGE_SIZE)
        setCanLoadMore(true)
    }

    useEffect(() => {
        setDefault()
        const c = new AbortController();
        setLoading(true);


        ProductApi.list(category_id, offset, c.signal)
            .then((list) => {
                setData(list.map(mapProduct))

                if (list.length < PAGE_SIZE) {
                    setCanLoadMore(false);
                }
            })
            .catch((e) => {
                if ((e as any).name !== "AbortError") setError(e);
            })
            .finally(() => setLoading(false));

        return () => c.abort();
    }, [category_id])

    useEffect(() => {
        const c = new AbortController();
        setLoading(true);

        ProductApi.list(category_id, offset, c.signal)
            .then((list) => {
                setData(prev => [...prev, ...list.map(mapProduct)])

                if (list.length < PAGE_SIZE) {
                    setCanLoadMore(false);
                }
            })
            .catch((e) => {
                if ((e as any).name !== "AbortError") setError(e);
            })
            .finally(() => setLoading(false));

        return () => c.abort();
    }, [offset])

    return {data, loading, error, loadMore, canLoadMore};
}