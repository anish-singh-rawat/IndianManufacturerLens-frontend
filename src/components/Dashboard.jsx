import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { logOut, selectCurrentUser, selectIsSuperAdmin } from '../store/slices/authSlice';

const Dashboard = () => {
    const user = useSelector(selectCurrentUser);
    const isSuperAdmin = useSelector(selectIsSuperAdmin);
    const dispatch = useDispatch();

    const metrics = [
        { label: 'Pending Orders', value: '24', color: 'var(--primary-glow)' },
        { label: 'Inventory (Lenses)', value: '1,250', color: 'var(--success)' },
        { label: 'Production Units', value: '142', color: 'var(--warning)' },
    ];

    return (
        <div className="flex h-screen" style={{ background: 'var(--background)', color: 'var(--foreground)' }}>
            {/* Sidebar */}
            <nav className="w-64 flex flex-col p-5" style={{ background: 'oklch(0.18 0.038 240)', borderRight: '1px solid var(--border)' }}>
                <div className="text-xl font-display font-bold mb-8 text-gradient-primary">Indian Lens Wholesale ERP</div>
                <ul className="flex-grow space-y-1">
                    {['Dashboard', 'Inventory', 'Production', 'Orders'].map((item, i) => (
                        <li key={item} className="px-3 py-2.5 rounded-xl cursor-pointer text-sm transition-all"
                            style={{
                                background: i === 0 ? 'linear-gradient(135deg, var(--primary) 0%, var(--primary-glow) 100%)' : 'transparent',
                                color: i === 0 ? 'var(--primary-foreground)' : 'var(--muted-foreground)',
                            }}>
                            {item}
                        </li>
                    ))}
                    {isSuperAdmin && (
                        <li className="mt-6 pt-6 px-3 py-2.5 rounded-xl cursor-pointer text-sm transition-all"
                            style={{ borderTop: '1px solid var(--border)', color: 'oklch(0.65 0.22 25)' }}>
                            System Settings
                        </li>
                    )}
                </ul>
                <div className="mt-auto pt-5" style={{ borderTop: '1px solid var(--border)' }}>
                    <div className="text-xs mb-3" style={{ color: 'var(--muted-foreground)' }}>{user} ({isSuperAdmin ? 'Admin' : 'User'})</div>
                    <button onClick={() => dispatch(logOut())}
                        className="w-full py-2 px-4 rounded-xl text-xs uppercase tracking-wider transition-all hover:opacity-80"
                        style={{ border: '1px solid var(--border)', color: 'var(--muted-foreground)' }}>
                        Logout
                    </button>
                </div>
            </nav>

            {/* Main Content */}
            <main className="flex-grow p-8 overflow-y-auto custom-scrollbar">
                <header className="mb-8">
                    <h1 className="text-2xl font-display font-bold" style={{ color: 'var(--foreground)' }}>Lens Manufacturing Overview</h1>
                </header>

                {/* Metrics */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
                    {metrics.map(m => (
                        <div key={m.label} className="glass rounded-2xl p-6">
                            <h3 className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: 'var(--muted-foreground)' }}>{m.label}</h3>
                            <p className="text-3xl font-display font-bold" style={{ color: m.color }}>{m.value}</p>
                        </div>
                    ))}
                </div>

                {/* Production Table */}
                <section className="glass rounded-2xl overflow-hidden">
                    <div className="p-5 border-b" style={{ borderColor: 'var(--border)' }}>
                        <h2 className="text-lg font-display font-semibold" style={{ color: 'var(--foreground)' }}>Live Production Pipeline</h2>
                    </div>
                    <table className="w-full text-left">
                        <thead style={{ borderBottom: '1px solid var(--border)' }}>
                            <tr>
                                {['Batch ID', 'Lens Type', 'Status', 'Capacity'].map(h => (
                                    <th key={h} className="px-6 py-3 text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--muted-foreground)' }}>{h}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {[
                                { id: '#9912', type: 'Progressive (HD)', status: 'Polishing', cap: '85%' },
                                { id: '#9913', type: 'Single Vision', status: 'Cutting', cap: '40%' },
                                { id: '#9914', type: 'Bifocal', status: 'Pending', cap: '0%' },
                            ].map((row, i) => (
                                <tr key={row.id} style={{ borderBottom: i < 2 ? '1px solid var(--border)' : 'none' }}>
                                    <td className="px-6 py-4 font-medium text-sm" style={{ color: 'var(--foreground)' }}>{row.id}</td>
                                    <td className="px-6 py-4 text-sm" style={{ color: 'var(--foreground)' }}>{row.type}</td>
                                    <td className="px-6 py-4">
                                        <span className="px-3 py-1 rounded-full text-xs font-semibold"
                                            style={{ background: 'color-mix(in oklab, var(--primary-glow) 15%, transparent)', color: 'var(--primary-glow)' }}>
                                            {row.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-sm font-semibold" style={{ color: 'var(--muted-foreground)' }}>{row.cap}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </section>

                {isSuperAdmin && (
                    <section className="mt-8 glass rounded-2xl p-6" style={{ borderLeft: '3px solid oklch(0.65 0.22 25)' }}>
                        <h2 className="text-lg font-display font-semibold mb-4" style={{ color: 'oklch(0.65 0.22 25)' }}>SuperAdmin Control Panel</h2>
                        <div className="flex gap-3">
                            {['Manage Staff', 'Inventory Restock', 'View Audit Logs'].map(btn => (
                                <button key={btn} className="px-5 py-2 rounded-xl font-semibold text-sm transition-all hover:opacity-80"
                                    style={{ background: 'oklch(0.65 0.22 25)', color: '#fff' }}>
                                    {btn}
                                </button>
                            ))}
                        </div>
                    </section>
                )}
            </main>
        </div>
    );
};

export default Dashboard;
