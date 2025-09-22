import { useTopSales } from "../model/useTopSales";
import { ProductGrid } from "@/entities/Product";
import { ErrorAlert, PreLoader } from "@/shared/ui";
import {DEFAULT_CURRENCY} from "@/app/constants.ts";

export const TopSales = () => {
    const { data, loading, error } = useTopSales();

    if (!loading && !error && data.length === 0) return null;

    return (
        <section className="top-sales my-5">
            <h2 className="text-center mb-4">Хиты продаж!</h2>

            {Boolean(error) && <ErrorAlert message="Не удалось загрузить хиты продаж" />}
            {loading && <PreLoader />}
            {!loading && !error && (
                <ProductGrid
                    products={data.map((p) => ({
                        img: p.image,
                        productName: p.title,
                        price: p.price,
                        currency: DEFAULT_CURRENCY,
                        link: `/catalog/${p.id}.html`,
                    }))}
                />
            )}
        </section>
    );
};
