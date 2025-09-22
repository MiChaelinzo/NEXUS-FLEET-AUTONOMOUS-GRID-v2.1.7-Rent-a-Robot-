// RevenueCat Web SDK Integration for Fleet Management
import { Purchases, PurchasesOffering, PurchasesPackage } from '@revenuecat/purchases-js';

interface UserAddress {
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

interface FleetUser {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  address?: UserAddress;
  phone?: string;
  isVerified: boolean;
  ageVerified: boolean;
  subscription?: string;
  createdAt: string;
}

class RevenueCatService {
  private initialized = false;
  private currentUser: FleetUser | null = null;

  // Initialize RevenueCat
  async initialize(apiKey: string, userId?: string) {
    try {
      await Purchases.configure({
        apiKey: apiKey,
        appUserId: userId
      });
      
      this.initialized = true;
      console.log('RevenueCat initialized successfully');
      
      if (userId) {
        await this.identifyUser(userId);
      }
      
      return true;
    } catch (error) {
      console.error('RevenueCat initialization failed:', error);
      throw error;
    }
  }

  // Identify user for RevenueCat
  async identifyUser(userId: string) {
    try {
      await Purchases.logIn(userId);
      console.log('User identified:', userId);
    } catch (error) {
      console.error('Failed to identify user:', error);
      throw error;
    }
  }

  // Get available offerings/products
  async getOfferings() {
    if (!this.initialized) {
      throw new Error('RevenueCat not initialized');
    }

    try {
      const offerings = await Purchases.getOfferings();
      return offerings;
    } catch (error) {
      console.error('Failed to get offerings:', error);
      throw error;
    }
  }

  // Purchase a package
  async purchasePackage(packageToPurchase: PurchasesPackage, userAddress: UserAddress) {
    if (!this.initialized) {
      throw new Error('RevenueCat not initialized');
    }

    try {
      // Set user attributes including address
      await Purchases.setAttributes({
        'street_address': userAddress.street,
        'city': userAddress.city,
        'state': userAddress.state,
        'zip_code': userAddress.zipCode,
        'country': userAddress.country,
        'purchase_timestamp': new Date().toISOString()
      });

      const purchaseResult = await Purchases.purchasePackage(packageToPurchase);
      
      console.log('Purchase successful:', purchaseResult);
      
      return {
        success: true,
        customerInfo: purchaseResult.customerInfo,
        transaction: purchaseResult.transaction
      };
    } catch (error) {
      console.error('Purchase failed:', error);
      throw error;
    }
  }

  // Get customer info
  async getCustomerInfo() {
    if (!this.initialized) {
      throw new Error('RevenueCat not initialized');
    }

    try {
      const customerInfo = await Purchases.getCustomerInfo();
      return customerInfo;
    } catch (error) {
      console.error('Failed to get customer info:', error);
      throw error;
    }
  }

  // Restore purchases
  async restorePurchases() {
    if (!this.initialized) {
      throw new Error('RevenueCat not initialized');
    }

    try {
      const customerInfo = await Purchases.restorePurchases();
      return customerInfo;
    } catch (error) {
      console.error('Failed to restore purchases:', error);
      throw error;
    }
  }

  // Check if user has active subscription
  async hasActiveSubscription(productId?: string) {
    try {
      const customerInfo = await this.getCustomerInfo();
      
      if (productId) {
        return customerInfo.entitlements.active[productId] !== undefined;
      }
      
      return Object.keys(customerInfo.entitlements.active).length > 0;
    } catch (error) {
      console.error('Failed to check subscription status:', error);
      return false;
    }
  }

  // Set user data
  setCurrentUser(user: FleetUser) {
    this.currentUser = user;
  }

  getCurrentUser() {
    return this.currentUser;
  }
}

// Export singleton instance
export const revenueCat = new RevenueCatService();
export type { UserAddress, FleetUser };