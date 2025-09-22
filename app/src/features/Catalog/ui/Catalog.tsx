import {useCategories, useProducts} from "@/features/Catalog/model";
import {ErrorAlert, PreLoader} from "@/shared/ui";
import {useState} from "react";
import {ProductGrid} from "@/entities/Product";
import {DEFAULT_CURRENCY} from "@/app/constants.ts";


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
        {categoriesLoading ? <PreLoader/> : null}
        {Boolean(categoriesError) ? <ErrorAlert message="Не удалось загрузить категории!"/> : null}
        {/*TODO: убрать перенос наверх по клику на категорию*/}
        {!categoriesLoading && !categoriesError && (
            <>
                <ul className="catalog-categories nav justify-content-center">
                    {
                        categories.map((category) => (
                            <li className="nav-item">
                                <a
                                    className={`nav-link ${activeCategoryId == category.id ? "active" : ""}`}
                                    href="#"
                                    onClick={() => setActiveCategoryId(category.id)}>{category.title}
                                </a>
                            </li>
                        ))
                    }
                </ul>
            </>
        )}
        {Boolean(productsError) && <ErrorAlert message={"Не удалось загрузить продукты!"}/>}
        {!Boolean(productsError) && products.length > 0 && <ProductGrid products={products.map((p) => ({
            img: p.image,
            productName: p.title,
            price: p.price,
            currency: DEFAULT_CURRENCY,
            link: `/catalog/${p.id}.html`,
        }))}
        />}
        {!Boolean(productsError) && productsLoading && <PreLoader/>}
        {
            canLoadMoreProducts && (
                <div className="text-center">
                    <br/>
                    <button
                        className="btn btn-outline-primary"
                        onClick={() => {loadMoreProducts()}}
                    >
                        Загрузить ещё
                    </button>
                </div>
            )
        }

</section>
}