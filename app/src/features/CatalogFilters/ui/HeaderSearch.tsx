import React, {useEffect, useState} from "react";
import {useNavigate} from "react-router-dom";
import {clearCategory, selectQuery, setQuery} from "@/features/CatalogFilters/model";
import {useAppDispatch, useAppSelector} from "@/app/hooks.ts";


export const HeaderSearch = () => {
    const [searchInvisible, setSearchInvisible] = useState(true);
    const searchValue = useAppSelector(selectQuery);
    const [draft, setDraft] = useState(searchValue);
    const dispatch = useAppDispatch();
    const navigate = useNavigate();

    // Обновляем отображаемое значение если оно обновилось в redux
    useEffect(() => {
        if (searchValue !== draft) {
            setDraft(searchValue)
        }
    }, [searchValue])

    const navigateToCatalog = () => {
        dispatch(setQuery(draft))
        dispatch(clearCategory())
        navigate("/catalog")
    }

    const onSearchClick = () => {
        if (searchInvisible) {
            setSearchInvisible(false);
        } else if (draft.trim() !== "") {
            navigateToCatalog();
        }
    }

    const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter" && draft.trim() !== "") {
            e.preventDefault();
            navigateToCatalog();
        }
    }

    return <>
        <form data-id="search-form"
              className={`header-controls-search-form form-inline ${searchInvisible ? "invisible" : ""}`}>
            <input
                className="form-control"
                placeholder="Поиск"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={onKeyDown}
            />
        </form>
        <div className="header-controls-pics">
            <div
                data-id="search-expander"
                className="header-controls-pic header-controls-search"
                onClick={onSearchClick}
            />
        </div>
    </>
}