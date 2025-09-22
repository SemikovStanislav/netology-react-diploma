import React from "react";

interface ErrorAlertProps {
    message: string;
    className?: string;
}

export const ErrorAlert: React.FC<ErrorAlertProps> = ({ message, className = "" }) => (
    <div className={`alert alert-danger my-4 ${className}`} role="alert">
        {message}
    </div>
);
