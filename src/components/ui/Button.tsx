'use client';

import React from 'react';
import clsx from 'clsx';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger';
  loading?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  loading = false,
  className,
  children,
  ...props
}) => {
  const base =
    'inline-flex items-center justify-center font-medium rounded-xl transition-all px-5 py-2.5 focus:outline-none focus:ring-2 focus:ring-offset-2 shadow-md active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed select-none';

  const variants = {
    primary: `
      bg-gradient-to-r from-blue-500 via-blue-600 to-indigo-600 
      hover:from-blue-600 hover:via-blue-700 hover:to-indigo-700 
      text-white focus:ring-blue-400
    `,
    secondary: `
      bg-gradient-to-r from-gray-100 to-gray-200 
      text-gray-800 hover:from-gray-200 hover:to-gray-300 
      border border-gray-300 focus:ring-gray-400
      dark:from-gray-700 dark:to-gray-800 dark:text-gray-100 dark:border-gray-600 dark:hover:from-gray-600
    `,
    danger: `
      bg-gradient-to-r from-rose-500 to-red-600 
      hover:from-rose-600 hover:to-red-700 
      text-white focus:ring-red-400
    `,
  };

  return (
    <button
      disabled={loading || props.disabled}
      className={clsx(
        base,
        variants[variant],
        loading && 'opacity-80 cursor-wait',
        className
      )}
      {...props}
    >
      {loading ? (
        <span className="flex items-center gap-2">
          <svg
            className="animate-spin h-4 w-4 text-white"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            ></circle>
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
            ></path>
          </svg>
          <span>Processing...</span>
        </span>
      ) : (
        children
      )}
    </button>
  );
};
