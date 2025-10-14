import React from "react";
import {Link} from "react-router-dom";

interface IProductPreview {
    img: string;
    productName: string;
    price: number;
    currency: string;
    link: string;
}

export const ProductPreview: React.FC<IProductPreview> = ({
                                                              img,
                                                              productName,
                                                              price,
                                                              currency,
                                                              link,
                                                          }) => {
    return (
        <div className="card">
            <div className="product-image-box">
                <img src={img} alt={productName} />
            </div>
            <div className="card-body">
                <p className="card-text product-card-text">{productName}</p>
                <p className="card-text">{price.toLocaleString()} {currency}</p>
                <Link to={link} className="btn btn-outline-primary">Заказать</Link>
            </div>
        </div>
    )
};
