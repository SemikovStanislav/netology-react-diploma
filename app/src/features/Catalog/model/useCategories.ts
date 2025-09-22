import {CategoryApi, type Category} from "@/entities/Category";
import {useEffect, useState} from "react";

export function useCategories() {
    const [data, setData] = useState<Category[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<unknown>(null);

    useEffect(() => {
        const c = new AbortController();
        setLoading(true);

        CategoryApi.list(c.signal)
            .then((list) => {setData([{id: null, title: "Все"}, ...list])})
            .catch((e) => {
                if ((e as any).name !== "AbortError") setError(e);
            })
            .finally(() => setLoading(false));

        return () => c.abort();
    }, [])

    return {data, loading, error};
}