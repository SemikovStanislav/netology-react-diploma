import React from "react";
import {ProductPreview} from "@/widgets/ProductPreview";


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
        <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 g-4">
            {products.map((p, idx) => (
                <div className="col" key={idx}>
                    <ProductPreview
                        img={p.img}
                        productName={p.productName}
                        price={p.price}
                        currency={p.currency}
                        link={p.link}
                        className="h-100"
                    />
                </div>
            ))}
        </div>
    );
};
