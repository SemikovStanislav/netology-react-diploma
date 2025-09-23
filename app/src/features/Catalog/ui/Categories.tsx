import {Alert, PreLoader} from "@/shared/ui";
import type {   Category} from "@/entities/Category";
import React from "react";
import {selectCategoryId, setCategory} from "@/features/CatalogFilters/model";
import {useAppDispatch, useAppSelector} from "@/app/hooks.ts";

interface ICategories {
    categoriesLoading: boolean;
    categoriesError: unknown;
    categories: Category[];
}

export const Categories: React.FC<ICategories> = ({
    categoriesLoading,
    categoriesError,
    categories,
                                                  }) => {
    const activeCategoryId = useAppSelector(selectCategoryId)
    const dispatch = useAppDispatch();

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
                                        dispatch(setCategory(category.id))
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