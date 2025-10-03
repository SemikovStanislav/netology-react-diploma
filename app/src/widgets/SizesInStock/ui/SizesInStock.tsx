import React, { useEffect } from "react";
import type { ProductSize } from "@/entities/Product";
import type { Dispatch, SetStateAction } from "react";

interface ISizesInStock {
    sizes: ProductSize[];
    currentSize: ProductSize | null;
    setCurrentSize: Dispatch<SetStateAction<ProductSize | null>>;
}

export const SizesInStock: React.FC<ISizesInStock> = ({
                                                          sizes,
                                                          currentSize,
                                                          setCurrentSize,
                                                      }) => {
    const allUnavailable = sizes.every(s => !s.available);

    useEffect(() => {
        if (!allUnavailable) {
            const isCurrentValid =
                !!currentSize &&
                sizes.some(s => s.size === currentSize.size && s.available);

            if (!isCurrentValid) {
                const firstAvail = sizes.find(s => s.available) ?? null;
                setCurrentSize(firstAvail);
            }
        } else {
            setCurrentSize(null);
        }
    }, [sizes, currentSize, setCurrentSize, allUnavailable]);

    if (allUnavailable) {
        return <p className="text-muted">Нет доступных размеров</p>;
    }

    const handleSelect = (size: ProductSize) => {
        if (!size.available) return;
        if (currentSize?.size === size.size) return;
        setCurrentSize(size);
    };

    const onKey = (e: React.KeyboardEvent<HTMLSpanElement>, size: ProductSize) => {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            handleSelect(size);
        }
    };

    return (
        <p>
            Размеры в наличии:
            {sizes.map((s) => {
                const isSelected = currentSize?.size === s.size;
                const classes = [
                    "catalog-item-size",
                    isSelected ? "selected" : "",
                    !s.available ? "disabled" : "",
                ]
                    .filter(Boolean)
                    .join(" ");

                return (
                    <span
                        key={s.size}
                        className={classes}
                        role="button"
                        tabIndex={s.available ? 0 : -1}
                        aria-disabled={!s.available}
                        title={!s.available ? "Нет в наличии" : undefined}
                        onClick={() => handleSelect(s)}
                        onKeyDown={(e) => onKey(e, s)}
                    >
                        {s.size}
                    </span>
                );
            })}
        </p>
    );
};
