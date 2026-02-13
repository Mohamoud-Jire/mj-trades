import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

const Input = ({
    label,
    error,
    icon: Icon,
    className,
    type = 'text',
    ...props
}) => {
    return (
        <div className="w-full">
            {label && (
                <label className="block text-sm font-medium text-[var(--text-muted)] mb-1.5">
                    {label}
                </label>
            )}
            <div className="relative">
                {Icon && (
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[var(--text-muted)]">
                        <Icon size={18} />
                    </div>
                )}
                <input
                    type={type}
                    className={twMerge(
                        clsx(
                            'w-full bg-[var(--bg-input)] border border-[var(--border-color)] text-[var(--text-main)] rounded-lg shadow-sm placeholder:text-slate-500 focus:ring-1 focus:ring-[var(--primary)] focus:border-[var(--primary)] block p-2.5',
                            Icon && 'pl-10',
                            error && 'border-[var(--danger)] focus:border-[var(--danger)] focus:ring-[var(--danger)]',
                            className
                        )
                    )}
                    {...props}
                />
            </div>
            {error && (
                <p className="mt-1 text-sm text-[var(--danger)]">{error}</p>
            )}
        </div>
    );
};

export default Input;
