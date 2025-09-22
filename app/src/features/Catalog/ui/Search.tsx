import React, { useState } from "react";

interface SearchProps {
    value: string;
    setValue: React.Dispatch<React.SetStateAction<string>>;
}

export const Search: React.FC<SearchProps> = ({ value, setValue }) => {
    const [draft, setDraft] = useState(value);

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter") {
            setValue(draft);
        }
    };

    const handleInput = (e: React.FormEvent<HTMLInputElement>) => {
        const val = e.currentTarget.value;
        setDraft(val);

        if (val === "") {
            setValue("");
        }
    };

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
};
