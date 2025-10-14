import React from "react";
import {ProductPreview} from "./ProductPreview";


interface IProductGrid {
    products: {
        img: string;
        productName: string;
        price: number;
        currency: string;
        link: string;
    }[];
}

export const ProductGrid: React.FC<IProductGrid> = ({ products }) => {
    return (
        <div className="row">
            {products.map((p) => (
                <div className="col-4 mb-4">
                    <ProductPreview
                        img={p.img}
                        productName={p.productName}
                        price={p.price}
                        currency={p.currency}
                        link={p.link}
                    />
                </div>
            ))}
        </div>
    );
};
