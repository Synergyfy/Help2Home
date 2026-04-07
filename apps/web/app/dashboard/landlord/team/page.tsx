'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import InvitePartnerModal from '@/components/shared/InvitePartnerModal';
import { Partner } from '@/lib/api/team';
import { toast } from 'react-toastify';
import { useLandlordTeam } from '@/hooks/useLandlordTeam';
import {
    HiOutlineUserGroup,
    HiOutlinePlus,
    HiOutlineEnvelope,
    HiOutlinePhone,
    HiOutlineCheckCircle,
    HiOutlineClock,
    HiOutlineChatBubbleLeftRight,
    HiOutlineTrash
} from 'react-icons/hi2';

export default function TeamPage() {
    const router = useRouter();
    const { partners, isLoading, isError, removeMember } = useLandlordTeam();
    const [filter, setFilter] = useState<'All' | 'Agent' | 'Caretaker'>('All');
    const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);

    const handleMessagePartner = (partner: Partner) => {
        toast.info(`Opening conversation with ${partner.name}...`);
        router.push(`/dashboard/landlord/support/inbox?tenantId=${partner.email}`);
    };

    const handleRemovePartner = (id: string, name: string) => {
        if (confirm(`Are you sure you want to remove ${name} from your partner network?`)) {
            removeMember(id);
        }
    };

    const filteredPartners = filter === 'All'
        ? partners
        : partners.filter(p => p.role === filter);

    const activePartners = partners.filter(p => p.status === 'Active').length;
    const pendingInvites = partners.filter(p => p.status === 'Pending').length;

    return (
        <div className="space-y-8 pb-12">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <h1 className="text-3xl font-semibold text-gray-900 tracking-tight">Partner Network</h1>
                    <p className="text-gray-500 mt-1">Collaborate with agents and caretakers to manage your properties efficiently.</p>
                </div>
                <button
                    onClick={() => setIsInviteModalOpen(true)}
                    className="flex items-center gap-2 px-6 py-3 bg-brand-green text-white rounded-2xl font-semibold hover:bg-green-700 transition-all shadow-lg shadow-green-100"
                >
                    <HiOutlinePlus size={20} />
                    Invite Partner
                </button>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-4xl border border-gray-100 shadow-sm">
                    <div className="size-12 rounded-2xl bg-brand-green/10 flex items-center justify-center text-brand-green mb-4">
                        <HiOutlineUserGroup size={24} />
                    </div>
                    <div className="text-2xl font-semibold text-gray-900">{activePartners}</div>
                    <div className="text-xs font-semibold text-gray-400 uppercase tracking-widest">Active Partners</div>
                </div>
                <div className="bg-white p-6 rounded-4xl border border-gray-100 shadow-sm">
                    <div className="size-12 rounded-2xl bg-orange-50 flex items-center justify-center text-orange-500 mb-4">
                        <HiOutlineClock size={24} />
                    </div>
                    <div className="text-2xl font-semibold text-gray-900">{pendingInvites}</div>
                    <div className="text-xs font-semibold text-gray-400 uppercase tracking-widest">Pending Invites</div>
                </div>
                <div className="bg-white p-6 rounded-4xl border border-gray-100 shadow-sm">
                    <div className="size-12 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600 mb-4">
                        <HiOutlineCheckCircle size={24} />
                    </div>
                    <div className="text-2xl font-semibold text-gray-900">{partners.reduce((acc, p) => acc + (typeof p.properties === 'number' ? p.properties : (Array.isArray(p.properties) ? p.properties.length : 0)), 0)}</div>
                    <div className="text-xs font-semibold text-gray-400 uppercase tracking-widest">Managed Properties</div>
                </div>
            </div>

            {/* Filter Tabs */}
            <div className="flex gap-2 border-b border-gray-100">
                {(['All', 'Agent', 'Caretaker'] as const).map((tab) => (
                    <button
                        key={tab}
                        onClick={() => setFilter(tab)}
                        className={`px-6 py-3 font-semibold text-sm transition-all border-b-2 ${filter === tab
                            ? 'border-brand-green text-brand-green'
                            : 'border-transparent text-gray-400 hover:text-gray-600'
                            }`}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            {/* Partners List */}
            <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden">
                <div className="divide-y divide-gray-50">
                    {filteredPartners.length > 0 ? (
                        filteredPartners.map((partner) => (
                            <div key={partner.id} className="p-6 hover:bg-gray-50/50 transition-colors">
                                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                                    <div className="flex items-center gap-4">
                                        <div className="size-14 rounded-2xl bg-brand-green/10 flex items-center justify-center text-brand-green font-semibold text-lg">
                                            {partner.name.split(' ').map(n => n[0]).join('')}
                                        </div>
                                        <div>
                                            <h3 className="font-semibold text-gray-900">{partner.name}</h3>
                                            <div className="flex items-center gap-2 mt-1">
                                                <span className={`text-[10px] font-semibold px-2 py-1 rounded-full uppercase tracking-widest ${partner.role === 'Agent'
                                                    ? 'bg-blue-50 text-blue-600'
                                                    : 'bg-purple-50 text-purple-600'
                                                    }`}>
                                                    {partner.role}
                                                </span>
                                                <span className={`text-[10px] font-semibold px-2 py-1 rounded-full uppercase tracking-widest ${partner.status === 'Active'
                                                    ? 'bg-green-50 text-green-600'
                                                    : partner.status === 'Pending'
                                                        ? 'bg-orange-50 text-orange-600'
                                                        : 'bg-gray-50 text-gray-600'
                                                    }`}>
                                                    {partner.status}
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
                                        <div className="text-sm">
                                            <div className="flex items-center gap-2 text-gray-500">
                                                <HiOutlineEnvelope size={16} />
                                                <span>{partner.email}</span>
                                            </div>
                                            <div className="flex items-center gap-2 text-gray-500 mt-1">
                                                <HiOutlinePhone size={16} />
                                                <span>{partner.phone}</span>
                                            </div>
                                        </div>

                                        <div className="text-right">
                                            <div className="text-sm font-semibold text-gray-900">{typeof partner.properties === 'number' ? partner.properties : (Array.isArray(partner.properties) ? partner.properties.length : 0)} Properties</div>
                                            <div className="text-xs text-gray-400 mt-1">Joined {new Date(partner.joinedDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}</div>
                                        </div>

                                            <button 
                                                onClick={() => handleRemovePartner(partner.id, partner.name)}
                                                className="p-2.5 bg-red-50 text-red-600 rounded-xl hover:bg-red-100 transition-colors shadow-sm active:scale-95"
                                                title={`Remove ${partner.name}`}
                                            >
                                                <HiOutlineTrash size={18} />
                                            </button>
                                            <button 
                                                onClick={() => handleMessagePartner(partner)}
                                                className="p-2.5 bg-brand-green text-white rounded-xl hover:bg-green-700 transition-colors shadow-sm active:scale-95"
                                                title={`Message ${partner.name}`}
                                            >
                                                <HiOutlineChatBubbleLeftRight size={18} />
                                            </button>
                                            <button className="p-2.5 border border-gray-200 text-gray-600 rounded-xl hover:bg-gray-50 transition-colors">
                                                <HiOutlinePhone size={18} />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                        ))
                    ) : (
                        <div className="p-12 text-center">
                            <HiOutlineUserGroup className="size-16 text-gray-300 mx-auto mb-4" />
                            <p className="text-gray-500 font-medium">No {filter.toLowerCase()} partners found.</p>
                            <button 
                                onClick={() => setIsInviteModalOpen(true)}
                                className="mt-4 text-sm font-semibold text-brand-green hover:underline"
                            >
                                Invite your first {filter.toLowerCase()} partner
                            </button>
                        </div>
                    )}
                </div>
            </div>

            {/* Invite Modal */}
            <InvitePartnerModal
                isOpen={isInviteModalOpen}
                onClose={() => setIsInviteModalOpen(false)}
                currentRole="landlord"
            />
        </div>
    );
}
