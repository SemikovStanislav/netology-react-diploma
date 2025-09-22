import {useCategories, useProducts} from "@/features/Catalog/model";
import {useState} from "react";
import {Categories} from "@/features/Catalog/ui/Categories.tsx";
import {Products} from "@/features/Catalog/ui/Products.tsx";


export const Catalog = () => {
    const [activeCategoryId, setActiveCategoryId] = useState<number | null>(null);
    const {
        data: categories,
        loading: categoriesLoading,
        error: categoriesError
    } = useCategories();
    const {
        data: products,
        loading: productsLoading,
        error: productsError,
        loadMore: loadMoreProducts,
        canLoadMore: canLoadMoreProducts
    } = useProducts(activeCategoryId);

    if (!categoriesLoading && !categoriesError && categories.length == 0) return null;

    return <section className="catalog">
        <h2 className="text-center">Каталог</h2>
        <Categories
            categoriesLoading={categoriesLoading}
            categoriesError={categoriesError}
            categories={categories}
            activeCategoryId={activeCategoryId}
            setActiveCategoryId={setActiveCategoryId}
        />
        {categories && categories.length > 0 && !Boolean(categoriesError) && !categoriesLoading && <Products
            products={products}
            productsLoading={productsLoading}
            productsError={productsError}
            loadMoreProducts={loadMoreProducts}
            canLoadMoreProducts={canLoadMoreProducts}
        />}


</section>
}