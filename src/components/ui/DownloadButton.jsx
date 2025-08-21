import React from 'react';

const DownloadButton = ({ children, onClick, type = "button", className = "", icon, transparent, ...props }) => {
    return (
        <button
            type={type}
            onClick={onClick}
            className={`
                flex items-center justify-center gap-2
                px-4 py-2 rounded-[500px]
                ${transparent ? 
                    'bg-transparent border border-white text-white hover:bg-[#05897e] hover:text-white' : 
                    'bg-white border border-white text-black hover:bg-[#05897e] hover:border-[#05897e] hover:text-white'}
                
                body-medium
                transition-colors duration-200
                ${className}
            `}
            {...props}
        >
            {children}
            {icon || (
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M12 4v16M5 13l7 7 7-7"
                    />
                </svg>
            )}
        </button>
    );
};

export default DownloadButton;
