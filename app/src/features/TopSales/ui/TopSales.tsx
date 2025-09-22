import { useTopSales } from "../model/useTopSales";
import { ProductGrid } from "@/widgets/ProductGrid";

export const TopSales = () => {
    const { data, loading, error } = useTopSales();

    // TODO Вынести лоадер и ошибку загрузки в shared. Сверстать их согласно макетам
    if (loading) return <div className="my-4 text-center">Загрузка…</div>;
    if (error)   return <div className="alert alert-danger my-4">Не удалось загрузить хиты продаж</div>;
    if (data.length === 0) return null;

    return (
        <section className="my-5">
            <h2 className="mb-4">Хиты продаж</h2>
            <ProductGrid
                products={data.map(p => ({
                    img: p.image,
                    productName: p.title,
                    price: p.price,
                    currency: "руб.",
                    link: `/catalog/${p.id}.html`,
                }))}
            />
        </section>
    );
};
