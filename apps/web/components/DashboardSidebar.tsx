'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useUserStore, Role } from '@/store/userStore';
import { useOnboardingStore } from '@/store/onboardingStore';
import {
    MdDashboard, MdPerson, MdFavorite, MdDescription, MdHistory,
    MdPayment, MdSupportAgent, MdSettings, MdNotifications,
    MdSchool, MdHomeWork, MdGroup, MdTrendingUp, MdPieChart,
    MdFolder, MdStorefront, MdAssignment, MdSecurity,
    MdExpandMore as RawMdExpandMore, MdClose as RawMdClose, MdLogout as RawMdLogout, MdChevronRight as RawMdChevronRight
} from 'react-icons/md';
import { IconType } from 'react-icons';
import { HiOutlineWrenchScrewdriver, HiOutlineChatBubbleLeftRight } from 'react-icons/hi2';
import { GoChecklist as RawGoChecklist } from "react-icons/go";
import { RxDashboard as RawRxDashboard } from "react-icons/rx";

const MdExpandMore = RawMdExpandMore as IconType;
const MdClose = RawMdClose as IconType;
const MdLogout = RawMdLogout as IconType;
const MdChevronRight = RawMdChevronRight as IconType;
const GoChecklist = RawGoChecklist as IconType;
const RxDashboard = RawRxDashboard as IconType;
import { useState } from 'react';

import { toast } from 'react-toastify';
import Logo from '@/components/shared/Logo';

interface NavItem {
    label: string;
    href?: string;
    icon: React.ComponentType<{ size?: number; className?: string }>;
    subItems?: NavItem[];
}

const NAV_CONFIG: Record<string, NavItem[]> = {
    admin: [
        { label: 'Dashboard', href: '/dashboard/admin', icon: RxDashboard },
        { label: 'My Profile', href: '/dashboard/admin/profile', icon: MdPerson },
        {
            label: 'User Management',
            href: '/dashboard/admin/users',
            icon: MdGroup,
            subItems: [
                {
                    label: 'Service Network',
                    href: '/dashboard/admin/users?tab=ecosystem',
                    icon: MdAssignment,
                    subItems: [
                        { label: 'Landlords', href: '/dashboard/admin/users?tab=landlords', icon: MdPerson },
                        { label: 'Caretakers', href: '/dashboard/admin/users?tab=caretakers', icon: MdSupportAgent },
                        { label: 'Agents', href: '/dashboard/admin/users?tab=agents', icon: MdGroup },
                    ]
                },
                { label: 'Resident Registry', href: '/dashboard/admin/users?tab=tenants', icon: MdPerson },
                { label: 'Venture Investors', href: '/dashboard/admin/users?tab=investors', icon: MdTrendingUp },
            ]
        },
        { label: 'Super Admin Tools', href: '/dashboard/admin/superrole', icon: MdSecurity },
        { label: 'Listings', href: '/dashboard/admin/listing', icon: GoChecklist },
        { label: 'Audit Logs', href: '/dashboard/admin/audit', icon: MdHistory },
        { label: 'Support Tickets', href: '/dashboard/admin/support', icon: MdSupportAgent },
        { label: 'Education Hub', href: '/dashboard/admin/education', icon: MdSchool },
        { label: 'Settings', href: '/dashboard/admin/settings', icon: MdSettings },
        { label: 'Marketplace', href: '/marketplace', icon: MdStorefront },
    ],
    tenant: [
        { label: 'Dashboard', href: '/dashboard/tenant', icon: RxDashboard },
        { label: 'Profile & Verification', href: '/dashboard/tenant/profile', icon: MdPerson },
        { label: 'Wishlist', href: '/dashboard/tenant/wishlist', icon: MdFavorite },
        { label: 'Apply for Rent', href: '/dashboard/tenant/apply', icon: MdDescription },
        { label: 'Applications', href: '/dashboard/tenant/applications', icon: MdHistory },
        { label: 'Payments', href: '/dashboard/tenant/payments', icon: MdPayment },
        { label: 'Support', href: '/dashboard/tenant/support', icon: MdSupportAgent },
        { label: 'Education Hub', href: '/dashboard/tenant/education', icon: MdSchool },
        { label: 'Settings', href: '/dashboard/tenant/settings', icon: MdSettings },
    ],
    landlord: [
        { label: 'Dashboard', href: '/dashboard/landlord', icon: MdDashboard },
        { label: 'My Profile', href: '/dashboard/landlord/profile', icon: MdPerson },
        { label: 'Properties', href: '/dashboard/landlord/properties', icon: MdHomeWork },
        { label: 'Tenants', href: '/dashboard/landlord/tenants', icon: MdGroup },
        { label: 'Applications', href: '/dashboard/landlord/applications', icon: MdAssignment },
        { label: 'Payments', href: '/dashboard/landlord/payments', icon: MdPayment },
        { label: 'Contracts', href: '/dashboard/landlord/contracts', icon: MdDescription },
        { label: 'Maintenance', href: '/dashboard/landlord/maintenance', icon: HiOutlineWrenchScrewdriver },
        { label: 'Partner Network', href: '/dashboard/landlord/team', icon: MdGroup },
        { label: 'Chat', href: '/dashboard/landlord/support/inbox', icon: HiOutlineChatBubbleLeftRight },
        { label: 'Support', href: '/dashboard/landlord/support', icon: MdSupportAgent },
        { label: 'Education Hub', href: '/dashboard/landlord/education', icon: MdSchool },
        { label: 'Settings', href: '/dashboard/landlord/settings', icon: MdSettings },
    ],
    investor: [
        { label: 'Overview', href: '/dashboard/investor', icon: MdDashboard },
        { label: 'Marketplace', href: '/dashboard/investor/invest', icon: MdStorefront },
        { label: 'Rental Financing', href: '/dashboard/investor/opportunities', icon: MdTrendingUp },
        { label: 'My Portfolio', href: '/dashboard/investor/investments', icon: MdPieChart },
        { label: 'Partner Applications', href: '/dashboard/investor/applications', icon: MdGroup },
        { label: 'Financial Reports', href: '/dashboard/investor/reports', icon: MdDescription },
        { label: 'Education Hub', href: '/dashboard/investor/education', icon: MdSchool },
        { label: 'Settings', href: '/dashboard/investor/settings', icon: MdSettings },
    ],
    caretaker: [
        { label: 'Dashboard', href: '/dashboard/caretaker', icon: MdDashboard },
        { label: 'My Profile', href: '/dashboard/caretaker/profile', icon: MdPerson },
        { label: 'Properties', href: '/dashboard/caretaker/properties', icon: MdHomeWork },
        { label: 'My Tasks', href: '/dashboard/caretaker/tasks', icon: MdAssignment },
        { label: 'Partner Network', href: '/dashboard/caretaker/team', icon: MdGroup },
        { label: 'Education Hub', href: '/dashboard/caretaker/education', icon: MdSchool },
        { label: 'Marketplace', href: '/marketplace', icon: MdStorefront },
    ],
    agent: [
        { label: 'Dashboard', href: '/dashboard/agent', icon: RxDashboard },
        { label: 'My Profile', href: '/dashboard/agent/profile', icon: MdPerson },
        { label: 'My Listings', href: '/dashboard/agent/properties', icon: MdHomeWork },
        { label: 'Leads & Clients', href: '/dashboard/agent/leads', icon: MdGroup },
        { label: 'Viewings/Schedule', href: '/dashboard/agent/schedule', icon: MdAssignment },
        { label: 'Transactions', href: '/dashboard/agent/transactions', icon: MdPayment },
        { label: 'Maintenance', href: '/dashboard/agent/maintenance', icon: HiOutlineWrenchScrewdriver }, // Added Maintenance link
        { label: 'Marketing Tools', href: '/dashboard/agent/marketing', icon: MdTrendingUp },
        { label: 'Documents', href: '/dashboard/agent/documents', icon: MdFolder },
        { label: 'Partner Network', href: '/dashboard/agent/team', icon: MdGroup },
        { label: 'Chat', href: '/dashboard/agent/support/inbox', icon: HiOutlineChatBubbleLeftRight },
        { label: 'Education Hub', href: '/dashboard/agent/education', icon: MdSchool },
        { label: 'Marketplace', href: '/marketplace', icon: MdStorefront },
        { label: 'Settings', href: '/dashboard/agent/settings', icon: MdSettings },
    ],
    superAdmin: [
        { label: 'Admin Dashboard', href: '/dashboard/admin', icon: RxDashboard },
        { label: 'Systems Health', href: '/dashboard/admin/health', icon: MdSecurity },
        { label: 'Education Hub', href: '/dashboard/superAdmin/education', icon: MdSchool },
        { label: 'Marketplace', href: '/marketplace', icon: MdStorefront },
    ],
    developer: [
        { label: 'Dashboard', href: '/dashboard/developer', icon: RxDashboard },
        { label: 'My Profile', href: '/dashboard/developer/profile', icon: MdPerson },
        { label: 'My Projects', href: '/dashboard/developer/projects', icon: MdHomeWork },
        { label: 'Portfolio', href: '/dashboard/developer/portfolio', icon: MdPieChart },
        { label: 'Investments', href: '/dashboard/developer/investments', icon: MdTrendingUp },
        { label: 'Maintenance', href: '/dashboard/developer/maintenance', icon: HiOutlineWrenchScrewdriver },
        { label: 'Education Hub', href: '/dashboard/developer/education', icon: MdSchool },
        { label: 'Marketplace', href: '/marketplace', icon: MdStorefront },
        { label: 'Settings', href: '/dashboard/developer/settings', icon: MdSettings },
    ]
};

const NavLink = ({ item, pathname, depth = 0, onClose }: { item: NavItem, pathname: string, depth?: number, onClose?: () => void }) => {
    const [isOpen, setIsOpen] = useState(false);
    const hasSubItems = item.subItems && item.subItems.length > 0;

    // Improved active detection for query params
    const getIsActive = () => {
        if (!item.href) return false;
        if (typeof window === 'undefined') return pathname === item.href;

        const currentFullUrl = pathname + window.location.search;
        if (item.href.includes('?')) {
            return currentFullUrl.includes(item.href);
        }
        return pathname === item.href;
    };

    const isActive = getIsActive();
    const Icon = item.icon as IconType;

    const toggleOpen = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setIsOpen(!isOpen);
    };

    return (
        <div className="space-y-1">
            <div className="relative">
                {item.href ? (
                    <div className="flex items-center group">
                        <Link
                            href={item.href}
                            onClick={onClose}
                            className={`
                                flex-1 flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-200
                                ${isActive
                                    ? 'bg-white text-brand-green font-semibold shadow-lg shadow-black/10'
                                    : 'text-white/80 hover:bg-white/10 hover:text-white'}
                                ${depth > 0 ? 'ml-4 py-2 text-[12px]' : 'text-[13px]'}
                            `}
                        >
                            <div className="flex items-center gap-3">
                                <Icon size={depth > 0 ? 16 : 20} className={isActive ? 'text-brand-green' : 'text-white/70 group-hover:text-white'} />
                                <span className="font-medium text-left">{item.label}</span>
                            </div>
                        </Link>
                        {hasSubItems && (
                            <button
                                onClick={toggleOpen}
                                className={`
                                    absolute right-2 p-1.5 rounded-lg transition-all
                                    ${isActive ? 'text-brand-green hover:bg-brand-green/5' : 'text-white/40 hover:bg-white/10 hover:text-white'}
                                `}
                            >
                                {isOpen ? <MdExpandMore size={18} /> : <MdChevronRight size={18} />}
                            </button>
                        )}
                    </div>
                ) : (
                    <button
                        onClick={toggleOpen}
                        className={`
                            w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-200 group
                            text-white/80 hover:bg-white/10 hover:text-white
                            ${depth > 0 ? 'ml-4 py-2 text-[12px]' : 'text-[13px]'}
                        `}
                    >
                        <div className="flex items-center gap-3">
                            <Icon size={depth > 0 ? 16 : 20} className="text-white/70 group-hover:text-white" />
                            <span className="font-medium text-left">{item.label}</span>
                        </div>
                        {hasSubItems && (
                            isOpen ? <MdExpandMore size={18} /> : <MdChevronRight size={18} />
                        )}
                    </button>
                )}
            </div>

            {hasSubItems && isOpen && (
                <div className="space-y-1 border-l border-white/10 ml-6">
                    {item.subItems?.map((sub, idx) => (
                        <NavLink key={idx} item={sub} pathname={pathname} depth={depth + 1} onClose={onClose} />
                    ))}
                </div>
            )}
        </div>
    );
};

export default function DashboardSidebar({ isOpen = false, onClose }: { isOpen?: boolean, onClose?: () => void }) {
    const pathname = usePathname();
    const router = useRouter();
    const { activeRole, resetUser, roles } = useUserStore();

    // Authorization Protection
    useEffect(() => {
        const isPathAdmin = pathname.startsWith('/dashboard/admin');
        const hasAdminRole = roles.includes('admin');

        if (isPathAdmin && !hasAdminRole) {
            toast.error("Unauthorized Access");
            if (activeRole) {
                router.replace(`/dashboard/${activeRole}`);
            } else {
                router.replace('/signin');
            }
        }
    }, [pathname, roles, activeRole, router]);

    const urlRole = pathname.split('/')[2] as Role;
    const currentRole = (urlRole && NAV_CONFIG[urlRole] ? urlRole : activeRole || 'tenant') as keyof typeof NAV_CONFIG;
    const navItems = NAV_CONFIG[currentRole];

    const handleLogout = () => {
        resetUser();
        useOnboardingStore.getState().resetOnboarding();
        if (typeof window !== 'undefined') {
            localStorage.removeItem('help2home_access_token');
            localStorage.removeItem('help2home_refresh_token');
        }
        toast.success('Signed out successfully');
        router.replace('/signin');
    };

    return (
        <aside className={`
            fixed inset-y-0 left-0 z-40 
            w-64 m-4 
            bg-brand-green text-white 
            rounded-2xl 
            transition-transform duration-300 ease-in-out
            flex flex-col shadow-2xl
            ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
        `}>
            {/* Logo */}
            <div className="p-6 flex items-center justify-between">
                <Link href="/" className="tracking-tight">
                    <Logo
                        width={40}
                        height={40}
                        className="brightness-0 invert"
                        textClassName="text-lg font-semibold text-white"
                    />
                </Link>
                <button onClick={onClose} className="md:hidden p-2 hover:bg-white/10 rounded-lg">
                    <MdClose size={24} />
                </button>
            </div>

            {/* Nav List */}
            <nav className="flex-1 px-4 space-y-1 overflow-y-auto custom-scrollbar">
                {navItems?.map((item, idx) => (
                    <NavLink key={idx} item={item} pathname={pathname} onClose={onClose} />
                ))}
            </nav>

            {/* Footer / Logout */}
            <div className="p-4 mt-auto border-t border-white/10">
                <button
                    onClick={handleLogout}
                    className="flex items-center gap-3 px-4 py-3 w-full text-white/80 hover:bg-red-500/20 hover:text-white rounded-xl transition-all"
                >
                    <MdLogout size={20} />
                    <span className="text-[13px] font-medium">Log Out</span>
                </button>
            </div>
        </aside>
    );
}
