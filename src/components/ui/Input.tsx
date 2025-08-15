import React from 'react';
import { clsx } from 'clsx';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
    helper_text?: string;
    left_icon?: React.ReactNode;
    right_icon?: React.ReactNode;
}

export const Input: React.FC<InputProps> = ({
    label,
    error,
    helper_text,
    left_icon,
    right_icon,
    className,
    id,
    ...props
}) => {
    const input_id = id || `input-${Math.random().toString(36).substr(2, 9)}`;

    const base_classes = 'block w-full px-3 py-2 border rounded-lg shadow-sm transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-0';

    const state_classes = {
        default: 'border-gray-300 focus:border-primary-500 focus:ring-primary-500',
        error: 'border-danger-300 focus:border-danger-500 focus:ring-danger-500',
    };

    const icon_classes = {
        left: 'pl-10',
        right: 'pr-10',
        both: 'pl-10 pr-10',
    };

    const has_left_icon = !!left_icon;
    const has_right_icon = !!right_icon;

    let icon_padding_class = '';
    if (has_left_icon && has_right_icon) {
        icon_padding_class = icon_classes.both;
    } else if (has_left_icon) {
        icon_padding_class = icon_classes.left;
    } else if (has_right_icon) {
        icon_padding_class = icon_classes.right;
    }

    return (
        <div className="w-full">
            {label && (
                <label htmlFor={input_id} className="block text-sm font-medium text-gray-700 mb-1">
                    {label}
                </label>
            )}

            <div className="relative">
                {left_icon && (
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <div className="h-5 w-5 text-gray-400">
                            {left_icon}
                        </div>
                    </div>
                )}

                <input
                    id={input_id}
                    className={clsx(
                        base_classes,
                        state_classes[error ? 'error' : 'default'],
                        icon_padding_class,
                        className
                    )}
                    {...props}
                />

                {right_icon && (
                    <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                        <div className="h-5 w-5 text-gray-400">
                            {right_icon}
                        </div>
                    </div>
                )}
            </div>

            {error && (
                <p className="mt-1 text-sm text-danger-600">{error}</p>
            )}

            {helper_text && !error && (
                <p className="mt-1 text-sm text-gray-500">{helper_text}</p>
            )}
        </div>
    );
};
