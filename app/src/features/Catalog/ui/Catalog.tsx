import {useCategories, useProducts} from "@/features/Catalog/model";
import {Categories} from "./Categories.tsx";
import {Products} from "./Products.tsx";
import {CatalogSearch} from "@/features/CatalogFilters/ui";


interface ICatalog {
    showSearch?: boolean;
}

export const Catalog: React.FC<ICatalog> = ({showSearch = false}) => {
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
    } = useProducts();

    if (!categoriesLoading && !categoriesError && categories.length == 0) return null;

    return <section className="catalog">
        <h2 className="text-center">Каталог</h2>
        {showSearch && <CatalogSearch />}
        <Categories
            categoriesLoading={categoriesLoading}
            categoriesError={categoriesError}
            categories={categories}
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