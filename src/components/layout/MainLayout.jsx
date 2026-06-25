import React, { useState } from 'react';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import { Outlet, useNavigate } from 'react-router-dom';
import { Plus } from 'lucide-react';
import GoBackButton from '../navigation/GoBackButton';

const MainLayout = () => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(window.innerWidth > 768);
    const navigate = useNavigate();

    React.useEffect(() => {
        const handleResize = () => {
            setIsSidebarOpen(window.innerWidth >= 1024);
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return (
        <div className="relative flex min-h-screen overflow-hidden" style={{ background: 'var(--background)' }}>
            {/* Background texture */}
            <div className="pointer-events-none fixed inset-0 dot-bg opacity-20 -z-10" />
            <div className="pointer-events-none fixed inset-0 overflow-hidden -z-10">
                <div className="absolute -top-40 right-[-5%] h-[500px] w-[500px] rounded-full blur-[160px]"
                    style={{ background: 'color-mix(in oklab, var(--primary) 12%, transparent)' }} />
                <div className="absolute bottom-[-10%] left-[-5%] h-[400px] w-[400px] rounded-full blur-[160px]"
                    style={{ background: 'color-mix(in oklab, var(--primary-glow) 8%, transparent)' }} />
            </div>

            <Sidebar isOpen={isSidebarOpen} toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />

            <div className={`relative z-10 flex h-screen flex-1 flex-col overflow-hidden transition-all duration-300 ${isSidebarOpen ? 'ml-0 md:ml-64' : 'ml-0'}`}>
                <div className="px-3 pt-3 md:px-5 md:pt-4">
                    <Topbar />
                </div>
                <main className="relative flex-1 overflow-x-hidden overflow-y-auto px-3 pb-20 pt-3 md:px-5 md:pb-8 md:pt-4 custom-scrollbar">
                    <div className="mx-auto flex w-full max-w-[1600px] flex-col gap-3">
                        {/* Go back bar */}
                        <div className="glass rounded-2xl px-4 py-2.5">
                            <GoBackButton />
                        </div>
                        {/* Page content */}
                        <div className="glass-strong rounded-2xl p-4 md:p-6 shadow-elegant">
                            <Outlet />
                        </div>
                    </div>
                </main>
            </div>

            {/* FAB – New Order */}
            <button
                onClick={() => navigate('/new-order')}
                className="fixed bottom-6 right-6 z-50 flex items-center justify-center rounded-full p-4 text-white shadow-glow transition-all hover:scale-110 focus:outline-none focus:ring-4 md:bottom-8 md:right-8"
                style={{
                    background: 'linear-gradient(135deg, var(--primary) 0%, var(--primary-glow) 100%)',
                    focusRingColor: 'var(--ring)',
                }}
                title="Create New Order"
            >
                <Plus className="w-6 h-6" />
            </button>
        </div>
    );
};

export default MainLayout;
