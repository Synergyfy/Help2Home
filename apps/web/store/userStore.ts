import React from 'react';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type Role = 'tenant' | 'landlord' | 'caretaker' | 'agent' | 'investor' | 'developer' | 'admin' | 'superAdmin';



export interface CommonProfile {
  firstName: string;
  lastName: string;
  dob: string;
  gender: string;
  maritalStatus: string;
  address: string;
  state: string;
  image: string;
}

export interface TenantProfileData {
  preferredLocation: string;
  budgetRange: string;
  moveInDate: string;
  propertyType: string;
  bedrooms: string;
  amenities: string[];
  employmentStatus?: string;
  employerName?: string;
  companyName?: string;
  organizationId?: string;
  jobTitle?: string;
  monthlySalary?: string;
  employmentType?: string;
  startDate?: string;
  employerContact?: string;
  nextOfKin?: {
    name: string;
    relationship: string;
    phone: string;
    email?: string;
  };
  guarantors?: {
    id: string;
    name: string;
    relationship: string;
    phone: string;
    email?: string;
    notes?: string;
    status: 'Contacted' | 'Verified' | 'Rejected';
  }[];
  bvn?: string;
  isBvnVerified?: boolean;
  nin?: string;
  isNinVerified?: boolean;
  // Section Verifications
  isBasicVerified?: boolean;
  isWorkVerified?: boolean;
  isNokVerified?: boolean;
  isGuarantorVerified?: boolean;
}

export interface LandlordProfileData {
  propertyCount: string;
  propertyTypes: string[];
  managementStyle: string;
  services: string[];
  experience: string;
  bankAccounts?: any[];
  // Section Verifications
  isBasicVerified?: boolean;
  isBankVerified?: boolean;
  isIdentityVerified?: boolean;
}


export interface PortfolioItem {
  id: string;
  title: string;
  description: string;
  image: string;
  status: 'completed' | 'in-progress' | 'planned';
}

export interface InvestmentCondition {
  minAmount: number;
  expectedReturn: string;
  timeline: string;
  riskLevel: 'low' | 'medium' | 'high';
}

export interface DeveloperProfileData {
  companyName: string;
  registrationNumber: string;
  yearsExperience: string;
  completedProjects: string;
  specialization: string[];
  portfolio: PortfolioItem[];
  investmentConditions: InvestmentCondition[];
  isVetted: boolean;
  // Section Verifications
  isBasicVerified?: boolean;
  isBusinessVerified?: boolean; // CAC/Reg
  isIdentityVerified?: boolean; // BVN/Director
}

export interface InvestorProfileData {
  investorType: 'individual' | 'corporate';
  preferredCategories: string[];
  investmentBudget: string;
  riskTolerance: 'low' | 'medium' | 'high';
  bankAccounts?: any[];
  // Section Verifications
  isBasicVerified?: boolean;
  isBankVerified?: boolean;
  isIdentityVerified?: boolean;
  isAccreditationVerified?: boolean;
}

export interface AgentProfileData {
  agencyName?: string;
  licenseNumber?: string;
  yearsExperience: string;
  specialization: string[];
  areasServed: string[];
  // Section Verifications
  isBasicVerified?: boolean;
  isLicenseVerified?: boolean;
  isIdentityVerified?: boolean;
}

export interface CaretakerProfileData {
  specialization: string[];
  yearsExperience: string;
  managedPropertiesCount: number;
  // Section Verifications
  isBasicVerified?: boolean;
  isIdentityVerified?: boolean;
}


interface UserState {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  fullName: string;
  phone: string;
  roles: Role[];       
  activeRole: Role | null; 
  token: string | null;
  verified: boolean;
  hasHydrated: boolean;
  onboardingCompleted: boolean;
  roleOnboardingCompleted: Partial<Record<Role, boolean>>;
  profile: CommonProfile;
  roleData: {
    tenant?: TenantProfileData;
    landlord?: LandlordProfileData;
    caretaker?: CaretakerProfileData;
    agent?: AgentProfileData;
    investor?: InvestorProfileData;
    developer?: DeveloperProfileData;
  };
  followedListers: string[];
  wishlist: string[];
  draftData: Record<string, any>;
  
  
  // Actions
  setUser: (data: Partial<UserState>) => void;
  updateProfile: (data: Partial<CommonProfile>) => void;
  updateRoleProfileData: (role: Role, data: any) => void;
  toggleFollowLister: (listerId: string) => void;
  toggleWishlist: (propertyId: string) => void;
  setActiveRole: (role: Role) => void;
  setEmailVerified: (status: boolean) => void;
  setPhoneVerified: (status: boolean) => void;
  setHasHydrated: (value: boolean) => void;
  resetUser: () => void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      id: '',
      email: '',
      firstName: '',
      lastName: '',
      fullName: '',
      phone: '',
      roles: [],
      token: null,
      activeRole: null,
      
      verified: false,
      hasHydrated: false,
      onboardingCompleted: false,
      roleOnboardingCompleted: {},
      profile: {
        firstName: '',
        lastName: '',
        dob: '',
        gender: '',
        maritalStatus: '',
        address: '',
        state: '',
        image: '/assets/dashboard/profile-placeholder.png',
      },
      roleData: {},
      followedListers: [],
      wishlist: [],
      draftData: {},

      setUser: (data) => set((state) => ({ ...state, ...data })),
      updateProfile: (data) => set((state) => ({
        profile: { ...state.profile, ...data }
      })),
      updateRoleProfileData: (role, data) => set((state) => ({
        roleData: { 
          ...state.roleData, 
          [role]: { ...state.roleData[role as keyof typeof state.roleData], ...data }
        }
      })),
      toggleFollowLister: (listerId) => set((state) => ({
        followedListers: state.followedListers.includes(listerId)
          ? state.followedListers.filter(id => id !== listerId)
          : [...state.followedListers, listerId]
      })),
      toggleWishlist: (propertyId) => set((state) => ({
        wishlist: state.wishlist.includes(propertyId)
          ? state.wishlist.filter(id => id !== propertyId)
          : [...state.wishlist, propertyId]
      })),
      setActiveRole: (activeRole) => set({ activeRole }),
      setEmailVerified: (verified) => set({ verified }),
      setPhoneVerified: (verified) => set({ verified }),
      setHasHydrated: (hasHydrated) => set({ hasHydrated }),
      resetUser: () => set({ 
       id: '', email: '', firstName: '', lastName: '', roles: [], activeRole: null, verified: false, fullName: '', phone: '',token: null,
        onboardingCompleted: false,
        roleOnboardingCompleted: {},
        profile: { firstName: '', lastName: '', dob: '', gender: '', maritalStatus: '', address: '', state: '', image: '/assets/dashboard/profile-placeholder.png' },
        roleData: {},
        draftData: {},
        followedListers: [],
        wishlist: []
      }),
    }),
    {
      name: 'help2home-session',
      onRehydrateStorage: () => (state) => state?.setHasHydrated(true),
    }
  )
);