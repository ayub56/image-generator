import React from 'react';

const Header: React.FC = () => {
    return (
        <header className="bg-slate-900/50 backdrop-blur-sm p-4 border-b border-slate-700/50 sticky top-0 z-10">
            <div className="container mx-auto flex justify-between items-center">
                <div className="flex items-center gap-3">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                    </svg>
                    <h1 className="text-2xl font-bold text-white">
                        Stellar<span className="text-indigo-400">AI</span>
                    </h1>
                </div>
            </div>
        </header>
    );
};

export default Header;