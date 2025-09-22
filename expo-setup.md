# 🚀 Expo Setup for FleetBot Pro Mobile

## Quick Conversion Guide: Web → Mobile App

This guide helps you quickly convert the current web app to a React Native mobile app using Expo for App Store deployment.

## 📱 Step-by-Step Conversion

### 1. Initialize Expo Project

```bash
# Create new Expo project
npx create-expo-app FleetBotProMobile --template blank-typescript

# Navigate to project
cd FleetBotProMobile

# Install dependencies
npm install react-native-purchases
npm install @expo/vector-icons
npm install expo-linear-gradient
npm install @react-navigation/native @react-navigation/stack
npm install react-native-screens react-native-safe-area-context
```

### 2. Configure app.json

```json
{
  "expo": {
    "name": "FleetBot Pro",
    "slug": "fleetbot-pro",
    "version": "1.0.0",
    "orientation": "portrait",
    "icon": "./assets/icon.png",
    "userInterfaceStyle": "dark",
    "splash": {
      "image": "./assets/splash.png",
      "resizeMode": "contain",
      "backgroundColor": "#0f172a"
    },
    "assetBundlePatterns": [
      "**/*"
    ],
    "ios": {
      "supportsTablet": true,
      "bundleIdentifier": "com.fleetbot.pro"
    },
    "android": {
      "adaptiveIcon": {
        "foregroundImage": "./assets/adaptive-icon.png",
        "backgroundColor": "#0f172a"
      },
      "package": "com.fleetbot.pro"
    },
    "web": {
      "favicon": "./assets/favicon.png"
    },
    "plugins": [
      "expo-linear-gradient"
    ]
  }
}
```

### 3. Convert Components to React Native

#### App.tsx (Mobile Version)
```typescript
import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

// Import mobile components
import { MobileHeader } from './components/MobileHeader';
import { MobileDashboard } from './components/MobileDashboard';
import { MobilePricing } from './components/MobilePricing';

export default function App() {
  const [user, setUser] = useState(null);
  const [showAdultContent, setShowAdultContent] = useState(false);

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <LinearGradient
        colors={['#0f172a', '#1e293b']}
        style={styles.background}
      >
        <MobileHeader 
          user={user}
          onLogin={() => {/* Handle login */}}
          showAdultContent={showAdultContent}
          onToggleAdultContent={() => setShowAdultContent(!showAdultContent)}
        />
        
        <ScrollView style={styles.content}>
          <MobileDashboard 
            vehicles={vehicles}
            showAdultContent={showAdultContent}
          />
          
          <MobilePricing
            plans={rentalPlans}
            showAdultContent={showAdultContent}
            onSubscribe={(planId) => {/* Handle subscription */}}
          />
        </ScrollView>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  background: {
    flex: 1,
  },
  content: {
    flex: 1,
  },
});
```

### 4. Mobile RevenueCat Integration

```typescript
// services/revenueCatMobile.ts
import Purchases, { PurchasesOffering, PurchasesPackage } from 'react-native-purchases';

class RevenueCatMobileService {
  private initialized = false;

  async initialize(apiKey: string, userId?: string) {
    try {
      await Purchases.configure({
        apiKey: apiKey,
        appUserID: userId
      });
      
      this.initialized = true;
      console.log('RevenueCat mobile initialized');
      return true;
    } catch (error) {
      console.error('RevenueCat mobile init failed:', error);
      throw error;
    }
  }

  async getOfferings(): Promise<PurchasesOffering[]> {
    if (!this.initialized) {
      throw new Error('RevenueCat not initialized');
    }

    try {
      const offerings = await Purchases.getOfferings();
      return offerings.all;
    } catch (error) {
      console.error('Failed to get offerings:', error);
      throw error;
    }
  }

  async purchasePackage(packageToPurchase: PurchasesPackage) {
    try {
      const purchaseResult = await Purchases.purchasePackage(packageToPurchase);
      return {
        success: true,
        customerInfo: purchaseResult.customerInfo
      };
    } catch (error) {
      console.error('Purchase failed:', error);
      throw error;
    }
  }
}

export const revenueCatMobile = new RevenueCatMobileService();
```

### 5. Build and Deploy

#### Setup EAS Build
```bash
# Install EAS CLI
npm install -g @expo/eas-cli

# Login to Expo
eas login

# Configure build
eas build:configure

# Build for iOS
eas build --platform ios

# Build for Android  
eas build --platform android
```

#### Submit to App Stores
```bash
# Submit to iOS App Store
eas submit --platform ios

# Submit to Google Play Store
eas submit --platform android
```

## 🎯 Key Differences: Web vs Mobile

### Web Version (Current):
- React + Tailwind CSS
- DOM manipulation
- Web-based RevenueCat SDK
- Browser-specific features

### Mobile Version (Target):
- React Native + StyleSheet
- Native components
- React Native RevenueCat SDK
- Mobile-specific features (push notifications, camera, etc.)

## 📋 Mobile-Specific Features to Add

1. **Push Notifications**: Fleet status updates
2. **Camera Integration**: QR code scanning
3. **GPS Integration**: Real-time location
4. **Biometric Auth**: Face ID/Touch ID
5. **Offline Mode**: Basic functionality
6. **Native Payments**: Apple Pay/Google Pay

## ⚡ Quick Migration Checklist

- [ ] Create Expo project
- [ ] Install RevenueCat React Native SDK
- [ ] Convert web components to React Native
- [ ] Update styling from Tailwind to StyleSheet
- [ ] Test RevenueCat integration
- [ ] Build with EAS
- [ ] Submit to App Stores
- [ ] Launch before September 30, 2025

## 🏆 Shipaton 2025 Compliance

✅ **New App**: Built specifically for the hackathon  
✅ **App Store Deployment**: iOS & Android  
✅ **RevenueCat Integration**: Native mobile SDK  
✅ **Timeline**: August 1 - September 30, 2025  

This setup ensures FleetBot Pro meets all RevenueCat Shipaton requirements with a native mobile app deployed to both App Stores! 🚀