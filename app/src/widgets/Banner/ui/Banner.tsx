import React from "react";

type BannerProps = {
    src: string;
    alt?: string;
    title?: string;
};

export const Banner: React.FC<BannerProps> = ({
                                                  src,
                                                  alt = "Баннер",
                                                  title,
                                              }) => {
    return (
                <div className="banner">
                    <img src={src} className="img-fluid" alt={alt}/>
                    <h2 className="banner-header">{title}</h2>
                </div>
    )
};
