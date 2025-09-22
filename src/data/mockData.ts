import { Vehicle, RentalPlan } from '../types';

export const vehicles: Vehicle[] = [
  {
    id: '1',
    name: 'NEXUS-X1 Industrial Unit',
    type: 'robot',
    status: 'available',
    location: {
      lat: 40.7128,
      lng: -74.0060,
      address: 'Neo-Manhattan Sector 7'
    },
    batteryLevel: 85,
    hourlyRate: 45,
    features: ['Quantum Lifting', 'Neural Assembly', 'AI Navigation', 'Plasma Welding'],
    imageUrl: 'https://images.pexels.com/photos/2085831/pexels-photo-2085831.jpeg?auto=compress&cs=tinysrgb&w=600',
    isAdultOnly: false
  },
  {
    id: '2',
    name: 'PHANTOM Surveillance Drone',
    type: 'drone',
    status: 'rented',
    location: {
      lat: 34.0522,
      lng: -118.2437,
      address: 'Neo-Angeles Grid Zone'
    },
    batteryLevel: 92,
    hourlyRate: 65,
    features: ['8K Neural Vision', 'Thermal Scan', 'Quantum GPS', 'Stealth Mode'],
    imageUrl: 'https://images.pexels.com/photos/724922/pexels-photo-724922.jpeg?auto=compress&cs=tinysrgb&w=600',
    isAdultOnly: false
  },
  {
    id: '3',
    name: 'TITAN Autonomous Hauler',
    type: 'truck',
    status: 'available',
    location: {
      lat: 41.8781,
      lng: -87.6298,
      address: 'Neo-Chicago Transport Hub'
    },
    hourlyRate: 120,
    features: ['Neural Autopilot', 'Quantum Cargo Bay', 'Plasma Engine', 'AI Route Optimization'],
    imageUrl: 'https://images.pexels.com/photos/1108117/pexels-photo-1108117.jpeg?auto=compress&cs=tinysrgb&w=600',
    isAdultOnly: false
  },
  {
    id: '4',
    name: 'APHRODITE Entertainment Android',
    type: 'robot',
    status: 'available',
    location: {
      lat: 36.1699,
      lng: -115.1398,
      address: 'Neo-Vegas Pleasure District'
    },
    batteryLevel: 78,
    hourlyRate: 200,
    features: ['Neural Interface', 'Emotion Engine', 'Privacy Protocol', 'Quantum Touch'],
    imageUrl: 'https://images.pexels.com/photos/8566473/pexels-photo-8566473.jpeg?auto=compress&cs=tinysrgb&w=600',
    isAdultOnly: true
  },
  {
    id: '5',
    name: 'VIPER Combat Drone',
    type: 'drone',
    status: 'maintenance',
    location: {
      lat: 32.7767,
      lng: -96.7970,
      address: 'Neo-Dallas Defense Grid'
    },
    batteryLevel: 45,
    hourlyRate: 150,
    features: ['Plasma Cannons', 'Shield Generator', 'Tactical AI', 'Stealth Cloak'],
    imageUrl: 'https://images.pexels.com/photos/442587/pexels-photo-442587.jpeg?auto=compress&cs=tinysrgb&w=600',
    isAdultOnly: false
  },
  {
    id: '6',
    name: 'SERAPH Medical Android',
    type: 'robot',
    status: 'available',
    location: {
      lat: 37.7749,
      lng: -122.4194,
      address: 'Neo-Francisco Med Center'
    },
    batteryLevel: 98,
    hourlyRate: 85,
    features: ['Bio Scanner', 'Nano Surgery', 'Neural Diagnosis', 'Quantum Healing'],
    imageUrl: 'https://images.pexels.com/photos/3912979/pexels-photo-3912979.jpeg?auto=compress&cs=tinysrgb&w=600',
    isAdultOnly: false
  }
];

export const rentalPlans: RentalPlan[] = [
  {
    id: 'basic',
    name: 'Neural Basic',
    duration: 'Hourly',
    price: 29,
    features: ['Basic Unit Access', 'Standard AI Support', 'Mobile Neural Link', 'Grid Monitoring']
  },
  {
    id: 'pro',
    name: 'Quantum Pro',
    duration: 'Daily',
    price: 199,
    features: ['All Unit Types', 'Priority Neural Link', 'Advanced Analytics', 'Fleet Command Center', 'Quantum Encryption'],
    popular: true
  },
  {
    id: 'enterprise',
    name: 'Corporate Grid',
    duration: 'Monthly',
    price: 999,
    features: ['Unlimited Access', '24/7 AI Concierge', 'Custom Integration', 'Dedicated Neural Manager', 'Quantum Security Suite']
  },
  {
    id: 'adult',
    name: 'Pleasure Protocol',
    duration: 'Hourly',
    price: 399,
    features: ['Adult-Only Androids', 'Private Neural Sessions', 'Discretion Guaranteed', 'Premium Support', 'Quantum Privacy Shield']
  }
];