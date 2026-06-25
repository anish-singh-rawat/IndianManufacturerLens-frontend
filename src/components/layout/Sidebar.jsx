import { PATHS } from '../../routes/paths';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation } from 'react-router-dom';
import { useState, useEffect, useMemo } from 'react';
import { Icon } from '@iconify/react';
import { NavLink } from 'react-router-dom';
import { logoutUser } from '../../services/authService';
import { logOut } from '../../store/slices/authSlice';
import { selectCurrentUser } from '../../store/slices/authSlice';
import { hasAccess } from '../../routes/permissions';
import { resetRegistration } from '../../store/slices/customerRegistrationSlice';
import logo from '../../assets/logo.png';

const navItems = [
    { label: 'Dashboard', icon: 'lucide:layout-dashboard', path: PATHS.ROOT },
    { label: 'Registration', icon: 'lucide:square-pen', subItems: [
        { label: 'Register Customer', path: PATHS.CUSTOMER.REGISTER },
        { label: 'Register Staff', path: PATHS.STAFF.REGISTER }
    ]},
    { label: 'Staff', icon: 'lucide:users', subItems: [
        { label: 'Staff List', path: PATHS.STAFF.LIST }
    ]},
    { label: 'Customer', icon: 'lucide:user-round', subItems: [
        { label: 'Customer List', path: PATHS.CUSTOMER.LIST },
        { label: 'Ship To', path: PATHS.CUSTOMER.SHIP_TO },
        { label: 'Pending Approvals', path: PATHS.APPROVALS },
        { label: 'Correction Needed', path: PATHS.CORRECTIONS }
    ]},
    { label: 'Customer Care', icon: 'lucide:headphones', subItems: [
        { label: 'New Order', path: PATHS.CUSTOMER_CARE.NEW_ORDER, isBold: true },
        { label: 'All Orders', path: PATHS.CUSTOMER_CARE.ALL_ORDERS },
        { label: 'Pending Orders', path: PATHS.CUSTOMER_CARE.PENDING_ORDERS },
        { label: 'Order Status', path: PATHS.CUSTOMER_CARE.ORDER_STATUS },
        { label: 'Service/Goods Order', path: PATHS.CUSTOMER_CARE.SERVICE_GOODS },
        { label: 'View Orders', path: PATHS.CUSTOMER_CARE.VIEW_ORDERS },
        { label: 'Upgrade Orders', path: PATHS.CUSTOMER_CARE.UPGRADE_ORDERS },
        { label: 'Update Customers', path: PATHS.CUSTOMER_CARE.UPDATE_CUSTOMERS },
    ]},
    { label: 'Drafts', icon: 'lucide:file-text', path: PATHS.DRAFTS },
    { label: 'Stores', icon: 'lucide:store', path: PATHS.STORES },
    { label: 'Reports', icon: 'lucide:chart-column', path: PATHS.OPERATIONS.REPORTS },
    { label: 'Process 1', icon: 'lucide:droplets', path: PATHS.OPERATIONS.TINT },
    { label: 'Process 2', icon: 'lucide:shield', path: PATHS.OPERATIONS.HARD_COAT },
    { label: 'Process 3', icon: 'lucide:layers-3', path: PATHS.OPERATIONS.ARC },
    { label: 'QC', icon: 'lucide:badge-check', path: PATHS.OPERATIONS.QC },
    { label: 'Fitting', icon: 'lucide:ruler', path: PATHS.OPERATIONS.FITTING },
    { label: 'Dispatch', icon: 'lucide:truck', path: PATHS.OPERATIONS.DISPATCH },
    { label: 'Inventory', icon: 'lucide:package-search', path: PATHS.INVENTORY },
];

const Sidebar = ({ isOpen, toggleSidebar }) => {
    const dispatch = useDispatch();
    const location = useLocation();
    const user = useSelector(selectCurrentUser);
    const [openSubmenus, setOpenSubmenus] = useState({});

    const filteredNavItems = useMemo(() => {
        return navItems.map(item => {
            if (item.subItems) {
                const filteredSubItems = item.subItems.filter(sub => hasAccess(sub.path, user));
                if (filteredSubItems.length === 0) return null;
                return { ...item, subItems: filteredSubItems };
            }
            return hasAccess(item.path, user) ? item : null;
        }).filter(Boolean);
    }, [user]);

    useEffect(() => {
        const newOpen = {};
        filteredNavItems.forEach(item => {
            if (item.subItems?.some(sub => sub.path === location.pathname)) {
                newOpen[item.label] = true;
            }
        });
        setOpenSubmenus(prev => ({ ...prev, ...newOpen }));
    }, [location.pathname, filteredNavItems]);

    const toggleSubmenu = (label) => setOpenSubmenus(prev => ({ ...prev, [label]: !prev[label] }));

    const handleLogout = async () => {
        try { await logoutUser(); } catch (e) { console.error(e); } finally {
            dispatch(resetRegistration());
            dispatch(logOut());
        }
    };

    const isParentActive = (item) => item.subItems?.some(sub => sub.path === location.pathname);

    return (
        <>
            <aside className={`fixed top-0 left-0 h-screen z-50 flex flex-col justify-between transition-transform duration-300 ${isOpen ? 'translate-x-0 w-64' : '-translate-x-full w-64'}`}
                style={{ background: 'oklch(0.18 0.038 240)', borderRight: '1px solid var(--border)' }}>

                {/* Logo */}
                <div className="py-5 px-4 flex justify-center border-b" style={{ borderColor: 'var(--border)' }}>
                    <img src={logo} alt="Indian Lens Wholesale" className="px-4 object-contain h-10 brightness-0 invert opacity-90" />
                </div>

                {/* Nav */}
                <nav className="mt-3 px-2 space-y-0.5 flex-1 max-h-[calc(100vh-180px)] overflow-y-auto custom-scrollbar">
                    {filteredNavItems.map((item) => (
                        <div key={item.label} className="mb-0.5">
                            {item.subItems ? (
                                <>
                                    <button
                                        onClick={() => toggleSubmenu(item.label)}
                                        className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm transition-all cursor-pointer"
                                        style={{
                                            background: isParentActive(item)
                                                ? 'linear-gradient(135deg, var(--primary) 0%, color-mix(in oklab, var(--primary-glow) 60%, var(--primary)) 100%)'
                                                : openSubmenus[item.label]
                                                    ? 'var(--accent)'
                                                    : 'transparent',
                                            color: isParentActive(item) ? 'var(--primary-foreground)' : 'var(--muted-foreground)',
                                            fontWeight: isParentActive(item) || openSubmenus[item.label] ? 600 : 400,
                                        }}
                                    >
                                        <div className="flex items-center gap-3">
                                            <Icon icon={item.icon} className="w-[18px] h-[18px]" />
                                            <span>{item.label}</span>
                                        </div>
                                        <Icon icon="lucide:chevron-down" className={`w-4 h-4 transition-transform duration-200 ${openSubmenus[item.label] ? 'rotate-180' : ''}`} />
                                    </button>

                                    <div className={`transition-all duration-300 ease-in-out overflow-hidden ${openSubmenus[item.label] ? 'max-h-[500px] opacity-100 mt-1' : 'max-h-0 opacity-0'}`}>
                                        <div className="rounded-xl py-1 mx-1 flex flex-col gap-0.5"
                                            style={{ background: 'var(--muted)', borderLeft: '2px solid var(--primary-glow)' }}>
                                            {item.subItems.map((subItem) => (
                                                <NavLink
                                                    key={subItem.path}
                                                    to={subItem.path}
                                                    className={({ isActive }) =>
                                                        `flex items-center pl-10 pr-3 py-2 text-xs font-medium transition-colors rounded-lg mx-1 ${isActive ? 'font-semibold' : ''}`
                                                    }
                                                    style={({ isActive }) => ({
                                                        color: isActive ? 'var(--primary-glow)' : 'var(--muted-foreground)',
                                                        background: isActive ? 'color-mix(in oklab, var(--primary-glow) 12%, transparent)' : 'transparent',
                                                    })}
                                                >
                                                    {subItem.label}
                                                </NavLink>
                                            ))}
                                        </div>
                                    </div>
                                </>
                            ) : (
                                <NavLink
                                    to={item.path}
                                    className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all"
                                    style={({ isActive }) => ({
                                        background: isActive
                                            ? 'linear-gradient(135deg, var(--primary) 0%, color-mix(in oklab, var(--primary-glow) 60%, var(--primary)) 100%)'
                                            : 'transparent',
                                        color: isActive ? 'var(--primary-foreground)' : 'var(--muted-foreground)',
                                        fontWeight: isActive ? 600 : 400,
                                        boxShadow: isActive ? '0 4px 20px -4px color-mix(in oklab, var(--primary) 50%, transparent)' : 'none',
                                    })}
                                >
                                    <Icon icon={item.icon} className="w-[18px] h-[18px]" />
                                    <span>{item.label}</span>
                                </NavLink>
                            )}
                        </div>
                    ))}
                </nav>

                {/* Bottom actions */}
                <div className="flex items-center justify-between w-full px-3 py-4 border-t gap-2"
                    style={{ borderColor: 'var(--border)' }}>
                    <button onClick={handleLogout}
                        className="flex items-center gap-2 text-xs font-semibold transition-colors py-2 px-3 rounded-xl flex-1 hover:bg-[var(--muted)]"
                        style={{ color: 'var(--muted-foreground)' }}>
                        <Icon icon="lucide:log-out" className="w-4 h-4" />
                        Logout
                    </button>
                    <button className="flex items-center gap-2 text-xs font-semibold transition-colors py-2 px-3 rounded-xl flex-1 hover:bg-[var(--muted)]"
                        style={{ color: 'var(--muted-foreground)' }}>
                        <Icon icon="lucide:circle-help" className="w-4 h-4" />
                        Help
                    </button>
                </div>
            </aside>

            {/* Edge toggle */}
            <button
                onClick={toggleSidebar}
                className={`fixed top-20 md:top-1/2 z-50 w-6 h-12 rounded-r-xl flex items-center justify-center -translate-y-1/2 transition-all duration-300 shadow-glow hover:w-8 ${isOpen ? 'left-64' : 'left-0'}`}
                style={{ background: 'linear-gradient(135deg, var(--primary) 0%, var(--primary-glow) 100%)', color: 'var(--primary-foreground)' }}
                aria-label="Toggle Sidebar"
            >
                <Icon icon={isOpen ? 'lucide:panel-left-close' : 'lucide:panel-left-open'} className="w-4 h-4" />
            </button>

            {/* Mobile backdrop */}
            {isOpen && (
                <div className="fixed inset-0 bg-black/50 z-40 md:hidden backdrop-blur-sm" onClick={toggleSidebar} />
            )}
        </>
    );
};

export default Sidebar;
