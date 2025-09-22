import {Alert, PreLoader} from "@/shared/ui";
import type {   Category} from "@/entities/Category";
import React from "react";

interface ICategories {
    categoriesLoading: boolean;
    categoriesError: unknown;
    categories: Category[];
    activeCategoryId: number | null;
    setActiveCategoryId: React.Dispatch<React.SetStateAction<number | null>>;
}

export const Categories: React.FC<ICategories> = ({
    categoriesLoading,
    categoriesError,
    categories,
    activeCategoryId,
    setActiveCategoryId,
                                                  }) => {
    return <>
        {categoriesLoading ? <PreLoader/> : null}
        {Boolean(categoriesError) ? <Alert message="Не удалось загрузить категории!"/> : null}
        {!categoriesLoading && !categoriesError && (
            <>
                <ul className="catalog-categories nav justify-content-center">
                    {
                        categories.map((category) => (
                            <li className="nav-item">
                                <a
                                    className={`nav-link ${activeCategoryId == category.id ? "active" : ""}`}
                                    href="#"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        setActiveCategoryId(category.id)
                                    }}
                                >
                                    {category.title}
                                </a>
                            </li>
                        ))
                    }
                </ul>
            </>
        )}
    </>
}