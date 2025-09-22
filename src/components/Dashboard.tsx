import React from 'react';
import { Vehicle } from '../types';
import { Battery, MapPin, DollarSign, Activity, TrendingUp, Zap, Cpu, Wifi, AlertTriangle } from 'lucide-react';

interface DashboardProps {
  vehicles: Vehicle[];
  showAdultContent: boolean;
}

export const Dashboard: React.FC<DashboardProps> = ({ vehicles, showAdultContent }) => {
  const filteredVehicles = vehicles.filter(vehicle => 
    showAdultContent || !vehicle.isAdultOnly
  );

  const stats = {
    total: filteredVehicles.length,
    available: filteredVehicles.filter(v => v.status === 'available').length,
    rented: filteredVehicles.filter(v => v.status === 'rented').length,
    revenue: filteredVehicles.reduce((sum, v) => sum + v.hourlyRate * (v.status === 'rented' ? 8 : 0), 0)
  };

  return (
    <div className="space-y-8">
      {/* Neural Network Status */}
      <div className="bg-slate-800/50 border border-cyan-500/30 rounded-2xl p-6 backdrop-blur-sm">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            FLEETBOT COMMAND CENTER
          </h2>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            <span className="text-green-400 text-sm">SHIPATON READY</span>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-blue-600/20 border border-blue-500/30 p-6 rounded-xl backdrop-blur-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-300 text-sm mb-1">TOTAL UNITS</p>
                <p className="text-3xl font-bold text-white">{stats.total}</p>
                <p className="text-xs text-blue-200">GRID CONNECTED</p>
              </div>
              <Activity className="h-8 w-8 text-blue-400" />
            </div>
          </div>

          <div className="bg-green-600/20 border border-green-500/30 p-6 rounded-xl backdrop-blur-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-300 text-sm mb-1">ACTIVE UNITS</p>
                <p className="text-3xl font-bold text-white">{stats.available}</p>
                <p className="text-xs text-green-200">READY TO DEPLOY</p>
              </div>
              <Zap className="h-8 w-8 text-green-400" />
            </div>
          </div>

          <div className="bg-purple-600/20 border border-purple-500/30 p-6 rounded-xl backdrop-blur-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-300 text-sm mb-1">DEPLOYED</p>
                <p className="text-3xl font-bold text-white">{stats.rented}</p>
                <p className="text-xs text-purple-200">IN OPERATION</p>
              </div>
              <Cpu className="h-8 w-8 text-purple-400" />
            </div>
          </div>

          <div className="bg-orange-600/20 border border-orange-500/30 p-6 rounded-xl backdrop-blur-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-orange-300 text-sm mb-1">CREDITS EARNED</p>
                <p className="text-3xl font-bold text-white">{stats.revenue}</p>
                <p className="text-xs text-orange-200">TODAY</p>
              </div>
              <TrendingUp className="h-8 w-8 text-orange-400" />
            </div>
          </div>
        </div>
      </div>

      {/* Fleet Grid */}
      <div className="bg-slate-800/50 border border-cyan-500/30 rounded-2xl p-6 backdrop-blur-sm">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-white">AUTONOMOUS FLEET GRID</h3>
          <div className="flex items-center space-x-2">
            <Wifi className="h-5 w-5 text-cyan-400" />
            <span className="text-cyan-400 text-sm">SYNC ACTIVE</span>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredVehicles.map((vehicle) => (
            <div key={vehicle.id} className="bg-slate-700/50 border border-gray-600/30 rounded-xl p-4 hover:border-cyan-500/50 transition-all">
              {/* Status Indicator */}
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-2">
                  <div className={`w-3 h-3 rounded-full ${
                    vehicle.status === 'available' ? 'bg-green-400 animate-pulse' :
                    vehicle.status === 'rented' ? 'bg-blue-400 animate-pulse' :
                    vehicle.status === 'maintenance' ? 'bg-yellow-400 animate-pulse' :
                    'bg-gray-400'
                  }`} />
                  <span className={`px-3 py-1 rounded-full text-xs uppercase ${
                    vehicle.status === 'available' ? 'bg-green-500/20 text-green-300 border border-green-500/30' :
                    vehicle.status === 'rented' ? 'bg-blue-500/20 text-blue-300 border border-blue-500/30' :
                    vehicle.status === 'maintenance' ? 'bg-yellow-500/20 text-yellow-300 border border-yellow-500/30' :
                    'bg-gray-500/20 text-gray-300 border border-gray-500/30'
                  }`}>
                    {vehicle.status}
                  </span>
                </div>
                
                {vehicle.isAdultOnly && (
                  <div className="flex items-center space-x-1">
                    <AlertTriangle className="h-4 w-4 text-pink-400" />
                    <span className="px-2 py-1 bg-pink-500/20 text-pink-300 rounded text-xs border border-pink-500/30">
                      18+
                    </span>
                  </div>
                )}
              </div>
              
              {/* Vehicle Image */}
              <div className="relative mb-4 overflow-hidden rounded-lg">
                <img
                  src={vehicle.imageUrl}
                  alt={vehicle.name}
                  className="w-full h-32 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <div className="absolute bottom-2 left-2 right-2">
                  <h4 className="font-bold text-white text-sm">{vehicle.name}</h4>
                </div>
              </div>
              
              {/* Location */}
              <div className="flex items-center space-x-2 mb-3">
                <MapPin className="h-4 w-4 text-cyan-400" />
                <span className="text-sm text-gray-300">{vehicle.location.address}</span>
              </div>
              
              {/* Battery Level */}
              {vehicle.batteryLevel && (
                <div className="flex items-center space-x-2 mb-3">
                  <Battery className="h-4 w-4 text-green-400" />
                  <div className="flex-1 bg-slate-600 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-green-400 to-cyan-400 h-2 rounded-full"
                      style={{ width: `${vehicle.batteryLevel}%` }}
                    />
                  </div>
                  <span className="text-sm text-green-400">{vehicle.batteryLevel}%</span>
                </div>
              )}
              
              {/* Features */}
              <div className="mb-4">
                <div className="flex flex-wrap gap-1">
                  {vehicle.features.slice(0, 2).map((feature, index) => (
                    <span key={index} className="px-2 py-1 bg-purple-500/20 text-purple-300 rounded text-xs border border-purple-500/30">
                      {feature}
                    </span>
                  ))}
                  {vehicle.features.length > 2 && (
                    <span className="px-2 py-1 bg-gray-500/20 text-gray-300 rounded text-xs border border-gray-500/30">
                      +{vehicle.features.length - 2}
                    </span>
                  )}
                </div>
              </div>
              
              {/* Price and Action */}
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-1">
                  <DollarSign className="h-4 w-4 text-cyan-400" />
                  <span className="text-lg font-bold text-white">{vehicle.hourlyRate}</span>
                  <span className="text-sm text-gray-400">/hr</span>
                </div>
                <button 
                  onClick={() => console.log('Deploy clicked for vehicle:', vehicle.id)}
                  className="bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600 text-white px-4 py-2 rounded-lg text-sm transition-all border border-cyan-500/50"
                >
                  DEPLOY
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};