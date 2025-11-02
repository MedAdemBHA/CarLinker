import React from 'react';

interface ExpertLayoutProps {
    children: React.ReactNode;
}

const ExpertLayout: React.FC<ExpertLayoutProps> = ({ children }) => {
    return (
        <div className="min-h-screen bg-[#F8FAFC] overflow-hidden">
            <main className="h-screen overflow-y-auto">
                {children}
            </main>
        </div>
    );
};

export default ExpertLayout;
