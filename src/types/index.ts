export interface Vehicle {
  id: string;
  name: string;
  type: 'robot' | 'drone' | 'truck';
  status: 'available' | 'rented' | 'maintenance' | 'offline';
  location: {
    lat: number;
    lng: number;
    address: string;
  };
  batteryLevel?: number;
  hourlyRate: number;
  features: string[];
  imageUrl: string;
  isAdultOnly?: boolean;
}

export interface RentalPlan {
  id: string;
  name: string;
  duration: string;
  price: number;
  features: string[];
  popular?: boolean;
}
