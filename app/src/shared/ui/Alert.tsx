import React from "react";

interface AlertProps {
    message: string;
    className?: string;
    type?: "info" | "warning" | "danger";
}

export const Alert: React.FC<AlertProps> = ({ message, className = "", type = "danger" }) => (
    <div className={`alert alert-${type} my-4 ${className}`} role="alert">
        {message}
    </div>
);
