import React from "react";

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
            <img src={img} className="card-img-top img-fluid" alt={productName}/>
            <div className="card-body">
                <p className="card-text">{productName}</p>
                <p className="card-text">{price.toLocaleString()} {currency}</p>
                <a href={link} className="btn btn-outline-primary">Заказать</a>
            </div>
        </div>
    )
};
