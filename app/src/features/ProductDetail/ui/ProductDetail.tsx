import {useProduct} from "@/features/ProductDetail/model";
import {Alert, PreLoader} from "@/shared/ui";
import {useEffect, useState} from "react";
import {ProductDetailWidget} from "@/entities/Product/ui/ProductDetailWidget.tsx";
import {SizesInStock} from "@/widgets/SizesInStock";
import type {ProductSize} from "@/entities/Product";
import {AmountSelector} from "@/widgets/AmountSelector";

interface IProductDetail {
    productId: string | undefined;
}

export const ProductDetail: React.FC<IProductDetail> = ({productId}) => {
    const {
        data: product,
        loading: productLoading,
        error: productError
    } = useProduct(productId);

    const [currentSize, setCurrentSize] = useState<ProductSize | null>(null)
    const [amount, setAmount] = useState(1);

    useEffect(() => {
        if (product?.sizes?.length) {
            const firstAvail = product.sizes.find((s) => s.available) ?? product.sizes[0];
            setCurrentSize(firstAvail);
        } else {
            setCurrentSize(null);
        }
    }, [product]);

    if (productLoading) return <PreLoader />;
    if (productError) return <Alert message={"Не удалось загрузить продукт!"} />;
    if (product == undefined) return null;

    // TODO: сделать добавление в корзину

    const hasAvailableSizes = product.sizes.some((s) => s.available);

    return (
        <section className="catalog-item">
            <ProductDetailWidget
                product={product}
                children={
                    <div className="text-center">
                        <SizesInStock
                            sizes={product.sizes}
                            currentSize={currentSize}
                            setCurrentSize={setCurrentSize}
                        />
                        {hasAvailableSizes && (
                            <>
                                <p>
                                    Количество:{" "}
                                    <AmountSelector amount={amount} setAmount={setAmount} />
                                </p>

                                <button className="btn btn-danger btn-block btn-lg">
                                    В корзину
                                </button>
                            </>
                        )}
                    </div>
                }
            />
        </section>
    );
};