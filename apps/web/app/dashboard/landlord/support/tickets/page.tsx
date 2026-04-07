'use client';

import React, { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import TicketList from '@/components/dashboard/landlord/support/TicketList';
import TicketDetail from '@/components/dashboard/landlord/support/TicketDetail';
import CreateTicketModal from '@/components/dashboard/landlord/support/CreateTicketModal';
import { Ticket } from '@/lib/api/support-types';
import { useLandlordSupport } from '@/hooks/useLandlordSupport';

function TicketsContent() {
    const searchParams = useSearchParams();
    const action = searchParams.get('action');
    
    const { tickets, isLoading, isError, createTicket, updateStatus } = useLandlordSupport();
    const [selectedTicketId, setSelectedTicketId] = useState<string | null>(null);
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

    useEffect(() => {
        if (action === 'create') {
            setIsCreateModalOpen(true);
        }
    }, [action]);

    const handleSelectTicket = (id: string) => {
        setSelectedTicketId(id);
    };

    const handleCloseDetail = () => {
        setSelectedTicketId(null);
    };

    const handleUpdateStatus = (status: string) => {
        if (!selectedTicketId) return;
        updateStatus({ id: selectedTicketId, status });
    };

    const handleCreateTicket = (newTicket: Ticket) => {
        createTicket(newTicket);
    };

    if (isLoading) return <div className="p-12 text-center text-gray-500 font-bold animate-pulse">Loading tickets...</div>;
    if (isError) return <div className="p-12 text-center text-red-500 font-bold">Failed to load support tickets.</div>;

    const selectedTicket = (tickets || []).find((t: Ticket) => t.id === selectedTicketId);

    return (
        <div className="pb-20 h-[calc(100vh-6rem)] flex flex-col">
            <div className="mb-6 flex justify-between items-center shrink-0">
                <div>
                    <Link href="/dashboard/landlord/support" className="text-gray-500 hover:text-gray-700 text-sm mb-1 inline-block">
                        ← Back to Support Hub
                    </Link>
                    <h1 className="text-2xl font-bold text-gray-900">Support Tickets</h1>
                </div>
                <button 
                    onClick={() => setIsCreateModalOpen(true)}
                    className="px-4 py-2 bg-[#00853E] text-white rounded-lg hover:bg-green-700 font-medium transition-colors shadow-sm flex items-center gap-2"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    Create Ticket
                </button>
            </div>

            <div className="flex-1 min-h-0 relative">
                {selectedTicket ? (
                    <div className="absolute inset-0 z-10 bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
                        <TicketDetail
                            ticket={selectedTicket}
                            onClose={handleCloseDetail}
                            onUpdateStatus={handleUpdateStatus}
                        />
                    </div>
                ) : (
                    <TicketList
                        tickets={tickets}
                        onSelect={handleSelectTicket}
                    />
                )}
            </div>

            <CreateTicketModal 
                isOpen={isCreateModalOpen}
                onClose={() => setIsCreateModalOpen(false)}
                onCreate={handleCreateTicket}
            />
        </div>
    );
}

export default function TicketsPage() {
    return (
        <Suspense fallback={<div className="flex items-center justify-center h-full">Loading Tickets...</div>}>
            <TicketsContent />
        </Suspense>
    );
}
