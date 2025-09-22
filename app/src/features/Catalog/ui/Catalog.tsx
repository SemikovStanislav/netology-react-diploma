import {useCategories, useProducts} from "@/features/Catalog/model";
import {useState} from "react";
import {Categories} from "@/features/Catalog/ui/Categories.tsx";
import {Products} from "@/features/Catalog/ui/Products.tsx";
import {Search} from "@/features/Catalog/ui/Search.tsx";


interface ICatalog {
    showSearch?: boolean;
}

export const Catalog: React.FC<ICatalog> = ({showSearch = false}) => {
    const [searchValue, setSearchValue] = useState("");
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
    } = useProducts(activeCategoryId, searchValue);

    if (!categoriesLoading && !categoriesError && categories.length == 0) return null;

    return <section className="catalog">
        <h2 className="text-center">Каталог</h2>
        {showSearch && <Search
            value={searchValue}
            setValue={setSearchValue}
        />}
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