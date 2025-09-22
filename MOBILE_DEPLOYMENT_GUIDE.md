# 📱 FleetBot Pro - Mobile App Deployment Guide

## 🎯 RevenueCat Shipaton 2025 - App Store Deployment

This guide will help you convert the current web app to a native mobile app and deploy it to the iOS and Android App Stores before the September 30th, 2025 deadline.

## 🚀 Quick Start - Convert to React Native

### Step 1: Create React Native App with Expo

```bash
# Create new Expo project
npx create-expo-app FleetBotProMobile --template blank-typescript

# Navigate to project
cd FleetBotProMobile

# Install RevenueCat for React Native
npm install react-native-purchases

# Install additional dependencies
npm install @expo/vector-icons react-native-elements
npm install @react-navigation/native @react-navigation/stack
npm install expo-linear-gradient expo-blur
```

### Step 2: Copy Core Components

Copy these files from the web version and adapt for React Native:
- `src/types/index.ts` → `types/index.ts`
- `src/data/mockData.ts` → `data/mockData.ts`
- `src/services/revenueCat.ts` → `services/revenueCat.ts` (update for RN)

### Step 3: Create Mobile-Optimized Components

```typescript
// components/MobileHeader.tsx
import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

// components/MobileDashboard.tsx
import React from 'react';
import { ScrollView, View, Text } from 'react-native';

// components/MobilePricing.tsx
import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
```

## 📱 App Store Deployment Steps

### iOS App Store (Apple)

#### Prerequisites:
1. **Apple Developer Account** ($99/year)
   - Sign up at https://developer.apple.com/
   - Complete enrollment process

2. **Expo Account**
   - Sign up at https://expo.dev/
   - Install EAS CLI: `npm install -g @expo/eas-cli`

#### Deployment Steps:

```bash
# 1. Configure EAS Build
eas build:configure

# 2. Build iOS app
eas build --platform ios

# 3. Submit to App Store
eas submit --platform ios
```

#### App Store Connect Setup:
1. Create new app in App Store Connect
2. Fill out app information:
   - **Name**: FleetBot Pro
   - **Category**: Business
   - **Description**: Revolutionary autonomous fleet management
3. Upload screenshots and app icon
4. Set pricing (Free with in-app purchases)
5. Submit for review

### Android (Google Play Store)

#### Prerequisites:
1. **Google Play Console Account** ($25 one-time fee)
   - Sign up at https://play.google.com/console/
   - Complete registration

#### Deployment Steps:

```bash
# 1. Build Android app
eas build --platform android

# 2. Submit to Google Play
eas submit --platform android
```

#### Google Play Console Setup:
1. Create new app in Play Console
2. Fill out store listing:
   - **App name**: FleetBot Pro
   - **Category**: Business
   - **Description**: Revolutionary autonomous fleet management
3. Upload screenshots and graphics
4. Set up pricing (Free with in-app purchases)
5. Submit for review

## 🔧 RevenueCat Mobile Integration

### Update RevenueCat Service for React Native:

```typescript
// services/revenueCat.ts (Mobile Version)
import Purchases, { 
  PurchasesOffering, 
  PurchasesPackage,
  CustomerInfo 
} from 'react-native-purchases';

class RevenueCatMobileService {
  async initialize(apiKey: string, userId?: string) {
    try {
      await Purchases.configure({
        apiKey: apiKey,
        appUserID: userId
      });
      
      console.log('RevenueCat initialized for mobile');
      return true;
    } catch (error) {
      console.error('RevenueCat mobile initialization failed:', error);
      throw error;
    }
  }

  async getOfferings() {
    try {
      const offerings = await Purchases.getOfferings();
      return offerings;
    } catch (error) {
      console.error('Failed to get mobile offerings:', error);
      throw error;
    }
  }

  async purchasePackage(packageToPurchase: PurchasesPackage) {
    try {
      const purchaseResult = await Purchases.purchasePackage(packageToPurchase);
      return {
        success: true,
        customerInfo: purchaseResult.customerInfo,
        transaction: purchaseResult.transaction
      };
    } catch (error) {
      console.error('Mobile purchase failed:', error);
      throw error;
    }
  }
}

export const revenueCatMobile = new RevenueCatMobileService();
```

## 📋 Pre-Submission Checklist

### iOS App Store:
- [ ] Apple Developer Account active
- [ ] App built with EAS Build
- [ ] App Store Connect project created
- [ ] App icons (1024x1024 and various sizes)
- [ ] Screenshots for iPhone and iPad
- [ ] App description and keywords
- [ ] Privacy policy URL
- [ ] Age rating completed
- [ ] In-app purchases configured
- [ ] RevenueCat integration tested

### Google Play Store:
- [ ] Google Play Console account active
- [ ] App built with EAS Build
- [ ] Play Console app created
- [ ] App icons and feature graphics
- [ ] Screenshots for phones and tablets
- [ ] App description and keywords
- [ ] Privacy policy URL
- [ ] Content rating completed
- [ ] In-app products configured
- [ ] RevenueCat integration tested

## ⏰ Timeline for Shipaton 2025

### Week 1 (August 1-7):
- [ ] Set up React Native project
- [ ] Convert core components
- [ ] Implement RevenueCat mobile SDK

### Week 2 (August 8-15):
- [ ] Complete mobile UI
- [ ] Test on iOS/Android simulators
- [ ] Create app store assets

### Week 3 (August 16-23):
- [ ] Build apps with EAS
- [ ] Set up App Store Connect & Play Console
- [ ] Submit apps for review

### Week 4-8 (August 24 - September 30):
- [ ] Handle app store reviews
- [ ] Launch apps
- [ ] Monitor and iterate

## 🎯 Success Metrics

- ✅ **App Store Approval**: Both iOS and Android
- ✅ **RevenueCat Integration**: Working in-app purchases
- ✅ **User Experience**: Smooth mobile interface
- ✅ **Timeline**: Live before September 30, 2025
- ✅ **Shipaton Compliance**: Meets all requirements

## 📞 Support Resources

- **Expo Documentation**: https://docs.expo.dev/
- **RevenueCat React Native**: https://docs.revenuecat.com/docs/reactnative
- **App Store Guidelines**: https://developer.apple.com/app-store/review/guidelines/
- **Google Play Policies**: https://play.google.com/about/developer-content-policy/

---

*This guide ensures FleetBot Pro meets all RevenueCat Shipaton 2025 requirements with native mobile apps deployed to both App Stores!* 🚀