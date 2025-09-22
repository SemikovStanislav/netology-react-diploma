import {Alert, PreLoader} from "@/shared/ui";
import {type Product, ProductGrid} from "@/entities/Product";
import {DEFAULT_CURRENCY} from "@/app/constants.ts";

interface IProducts {
    productsError: unknown;
    products: Product[];
    productsLoading: boolean;
    canLoadMoreProducts: boolean;
    loadMoreProducts: () => void;
}

export const Products: React.FC<IProducts> = ({
    productsError,
    products,
    productsLoading,
    canLoadMoreProducts,
    loadMoreProducts,
                                              }) => {
    return (<>
        {Boolean(productsError) && <Alert message={"Не удалось загрузить продукты!"}/>}
        {!Boolean(productsError) && !productsLoading && products.length == 0 && <Alert message={"В выбранной категории отстутствуют продукты"} type="warning"/>}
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
            canLoadMoreProducts && !productsLoading && !Boolean(productsError) && (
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
    </>)
}