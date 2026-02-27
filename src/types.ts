export type UserRole = 'customer' | 'mechanic' | 'admin';

export interface User {
  id: string;
  email: string;
  mobile: string;
  role: UserRole;
  name: string;
  walletBalance: number;
  rating: number;
  reviewCount: number;
}

export interface PromoCode {
  code: string;
  discountType: 'percentage' | 'fixed';
  value: number;
  minOrderValue: number;
}

export interface Vehicle {
  type: string;
  number: string;
  model: string;
}

export interface Job {
  id: string;
  customerId: string;
  mechanicId?: string;
  status: 'searching' | 'assigned' | 'in_progress' | 'pending_approval' | 'completed';
  serviceType: 'repair' | 'tire' | 'battery' | 'towing' | 'fuel' | 'lockout' | 'winching' | 'wash' | 'detailing';
  location: string;
  vehicle: Vehicle;
  issueDescription: string;
  
  // Pricing
  visitFee: number;
  laborFee: number;
  partsCost: number;
  platformFee: number;
  nightFee: number;
  surgeMultiplier: number;
  
  appliedPromo?: PromoCode;
  paymentMethod?: 'wallet' | 'cash' | 'card';
  
  isApprovedByCustomer: boolean;
  isNightShift: boolean;
  isMonsoonSurge: boolean;
  
  oldPartPhoto?: string;
  receiptPhoto?: string;
  
  customerRating?: number;
  customerReview?: string;
  mechanicRating?: number;
  mechanicReview?: string;
  
  createdAt: number;
}

export interface PricingConfig {
  visitFee: number;
  laborTiers: {
    tier1: number;
    tier2: number;
  };
  basePlatformFee: number;
  platformLaborPercent: number;
  nightFee: number;
  monsoonMultiplier: number;
}

export const DEFAULT_PRICING: PricingConfig = {
  visitFee: 250,
  laborTiers: {
    tier1: 400,
    tier2: 800,
  },
  basePlatformFee: 199,
  platformLaborPercent: 0.2,
  nightFee: 300,
  monsoonMultiplier: 1.2,
};
