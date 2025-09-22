import React from "react";

interface IProductPreview {
    img: string;
    productName: string;
    price: number;
    currency: string;
    link: string;
    className?: string;
}

export const ProductPreview: React.FC<IProductPreview> = ({
                                                              img,
                                                              productName,
                                                              price,
                                                              currency,
                                                              link,
                                                              className = "",
                                                          }) => {
    return (
        <div className={`card h-100 ${className}`}>
            <img src={img} className="card-img-top img-fluid" alt={productName} />
            <div className="card-body d-flex flex-column">
                <p className="card-text flex-grow-1">{productName}</p>
                <p className="card-text">{price.toLocaleString()} {currency}</p>
                <a href={link} className="btn btn-outline-primary mt-auto">
                    Заказать
                </a>
            </div>
        </div>
    );
};
