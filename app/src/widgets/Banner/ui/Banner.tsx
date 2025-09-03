import React from "react";
import "./Banner.css";

type BannerProps = {
    src: string;
    alt?: string;
    title?: string;
    rightOffset?: string;
    vAlign?: "center" | "top" | "bottom";
    dimBackground?: boolean;
};

export const Banner: React.FC<BannerProps> = ({
                                                  src,
                                                  alt = "Баннер",
                                                  title,
                                                  rightOffset = "5%",
                                                  vAlign = "center",
                                                  dimBackground = true,
                                              }) => {
    return (
        <section className="banner-section">
            <img src={src} alt={alt} className="banner-img" />

            {title && (
                <>
                    {dimBackground && <div className="banner-dim" aria-hidden />}
                    <h1
                        className={`banner-title ${vAlign}`}
                        style={{ right: rightOffset }}
                    >
                        {title}
                    </h1>
                </>
            )}
        </section>
    );
};
