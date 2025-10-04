import React from "react";

interface AmountSelectorProps {
    amount: number;
    setAmount: (value: number) => void;
    min?: number;
    max?: number;
}

export const AmountSelector: React.FC<AmountSelectorProps> = ({
                                                                  amount,
                                                                  setAmount,
                                                                  min = 1,
                                                                  max = 10,
                                                              }) => {
    const dec = () => {
        if (amount > min) setAmount(amount - 1);
    };
    const inc = () => {
        if (max !== undefined && amount >= max) return;
        setAmount(amount + 1);
    };

    return (
        <p>
            Количество:{" "}
            <span className="btn-group btn-group-sm pl-2">
              <button className="btn btn-secondary" onClick={dec} disabled={amount <= min}>
                -
              </button>
              <span className="btn btn-outline-primary">{amount}</span>
              <button className="btn btn-secondary" onClick={inc} disabled={max !== undefined && amount >= max}>
                +
              </button>
            </span>
        </p>

    );
};
