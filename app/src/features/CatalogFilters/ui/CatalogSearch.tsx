import React, {useEffect, useState} from "react";
import {useAppDispatch, useAppSelector} from "@/app/hooks.ts";
import {selectQuery} from "@/features/CatalogFilters/model/selectors.ts";
import {clearQuery, setQuery} from "@/features/CatalogFilters/model";

export const CatalogSearch = () => {
    const query= useAppSelector(selectQuery)
    const dispatch = useAppDispatch();
    const [draft, setDraft] = useState(query);

    // Обновляем отображаемое значение, если значение из redux изменилось
    useEffect(() => {
        if (query !== draft) {
            setDraft(query)
        }
    }, [query])

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter") {
            dispatch(setQuery(draft));
        }
    };

    const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = e.currentTarget.value;
        setDraft(val);

        if (val === "") {
            dispatch(clearQuery())
        }
    }

    return <>
        <input
            type="search"
            className="form-control rounded-pill"
            placeholder="Поиск"
            aria-label="Поиск"
            value={draft}
            onInput={handleInput}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={handleKeyDown}
        />
        <br/>
    </>;
}