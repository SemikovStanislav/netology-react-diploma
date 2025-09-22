import { mapProduct, type Product, ProductApi } from "@/entities/Product";
import { useEffect, useRef, useState } from "react";

const PAGE_SIZE = 6;

export const useProducts = (category_id: number | null) => {
    const [data, setData] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<unknown>(null);
    const [offset, setOffset] = useState<number>(PAGE_SIZE);
    const [canLoadMore, setCanLoadMore] = useState<boolean>(true);

    const loadMore = () => setOffset((prev) => prev + PAGE_SIZE);

    // отслеживаем смену категории
    const prevCategoryRef = useRef<number | null>(category_id);
    const reqIdRef = useRef(0);

    useEffect(() => {
        const prevCategory = prevCategoryRef.current;
        const categoryChanged = category_id !== prevCategory;

        // если категория сменилась — чистим и возвращаем offset к дефолту
        if (categoryChanged) {
            prevCategoryRef.current = category_id;
            setData([]);
            setCanLoadMore(true);

            // не делаем запрос с "старым" offset
            if (offset !== PAGE_SIZE) {
                setOffset(PAGE_SIZE); // это вызовет повторный запуск эффекта уже с корректным offset
                return;               // ← выходим, чтобы не было лишнего запроса
            }
        }

        const id = ++reqIdRef.current;
        const c = new AbortController();
        setLoading(true);
        setError(null);

        ProductApi.list(category_id, offset, c.signal)
            .then((list) => {
                // игнорируем устаревшие ответы
                if (reqIdRef.current !== id) return;

                const items = list.map(mapProduct);

                // если это первая страница (offset === PAGE_SIZE) — заменяем;
                // иначе — добавляем к существующим.
                setData((prev) => (offset === PAGE_SIZE ? items : [...prev, ...items]));

                if (list.length < PAGE_SIZE) setCanLoadMore(false);
            })
            .catch((e: unknown) => {
                if ((e as any)?.name !== "AbortError") setError(e);
            })
            .finally(() => {
                if (reqIdRef.current === id) setLoading(false);
            });

        return () => c.abort();
    }, [category_id, offset]);

    return { data, loading, error, loadMore, canLoadMore };
};
