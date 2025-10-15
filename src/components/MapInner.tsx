
'use client';

import 'leaflet/dist/leaflet.css';
import React, { useState, useEffect, useMemo, useRef } from 'react';
import L from 'leaflet';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from './ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from './ui/dialog';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { BatteryCharging, MapPin, Loader, List } from 'lucide-react';
import { useTranslation } from '@/context/translation-context';

// Indian EV Charging Station data
const allStations = [
  // North India
  { id: 1, name: 'ChargeGrid Hub Delhi', address: 'Connaught Place, New Delhi, Delhi', lat: 28.6324, lng: 77.2167 },
  { id: 2, name: 'Statiq EV Charging', address: 'Sector 18, Noida, Uttar Pradesh', lat: 28.5706, lng: 77.3261 },
  { id: 3, name: 'Volttic EV Charging', address: 'Sector 29, Gurgaon, Haryana', lat: 28.4673, lng: 77.0653 },
  { id: 4, name: 'Tata Power EZ Charge', address: 'Sector 17, Chandigarh', lat: 30.7415, lng: 76.7766 },
  { id: 5, name: 'Jaipur EV Point', address: 'C-Scheme, Jaipur, Rajasthan', lat: 26.9037, lng: 75.7930 },
  { id: 18, name: 'EESL Charging Station', address: 'The Mall, Shimla, Himachal Pradesh', lat: 31.1048, lng: 77.1734 },
  { id: 19, name: 'Charge My EV', address: 'Gandhi Nagar, Jammu, Jammu and Kashmir', lat: 32.7036, lng: 74.8721 },
  { id: 20, name: 'Tata Power EZ Charge', address: 'Rajpur Road, Dehradun, Uttarakhand', lat: 30.3165, lng: 78.0322 },
  { id: 21, 'name': 'Statiq Charging', 'address': 'Mall Road, Amritsar, Punjab', 'lat': 31.6340, 'lng': 74.8723 },
  { id: 33, 'name': 'E-Fill Electric', 'address': 'Lucknow, Uttar Pradesh', 'lat': 26.8467, 'lng': 80.9462 },
  { id: 34, 'name': 'PlugNGo', 'address': 'Faridabad, Haryana', 'lat': 28.4089, 'lng': 77.3178 },
  { id: 35, 'name': 'Ather Grid', 'address': 'Leh, Ladakh', 'lat': 34.1650, 'lng': 77.5771 },

  // West India
  { id: 6, name: 'Magenta ChargeGrid', address: 'Bandra Kurla Complex, Mumbai, Maharashtra', lat: 19.0689, lng: 72.8693 },
  { id: 7, name: 'Ather Grid Pune', address: 'Koregaon Park, Pune, Maharashtra', lat: 18.5362, lng: 73.8938 },
  { id: 8, name: 'Adani EV Charging', address: 'SG Highway, Ahmedabad, Gujarat', lat: 23.0380, lng: 72.5083 },
  { id: 22, 'name': 'Goan Chargers', 'address': 'Panjim, Goa', 'lat': 15.4909, 'lng': 73.8278 },
  { id: 36, 'name': 'Tata Power', 'address': 'Nagpur, Maharashtra', 'lat': 21.1458, 'lng': 79.0882 },
  { id: 37, 'name': 'ChargeZone', 'address': 'Surat, Gujarat', 'lat': 21.1702, 'lng': 72.8311 },
  { id: 38, 'name': 'Kazoom EV', 'address': 'Navi Mumbai, Maharashtra', 'lat': 19.0330, 'lng': 73.0297 },
  { id: 39, 'name': 'Volttic', 'address': 'Gandhinagar, Gujarat', 'lat': 23.2156, 'lng': 72.6369 },
  { id: 61, 'name': 'Relux Electric', 'address': 'Daman, Daman and Diu', 'lat': 20.4283, 'lng': 72.8732 },
  { id: 62, 'name': 'Statiq Charging', 'address': 'Silvassa, Dadra and Nagar Haveli', 'lat': 20.2764, 'lng': 73.0083 },


  // South India
  { id: 9, name: 'Bescom EV Charging', address: 'Indiranagar, Bengaluru, Karnataka', lat: 12.9784, lng: 77.6408 },
  { id: 10, name: 'Zeon Charging', address: 'T. Nagar, Chennai, Tamil Nadu', lat: 13.0400, lng: 80.2435 },
  { id: 11, name: 'Fortum Charge & Drive', address: 'Hitech City, Hyderabad, Telangana', lat: 17.4486, lng: 78.3908 },
  { id: 12, name: 'Relux Electric', address: 'Kochi, Kerala', lat: 9.9312, lng: 76.2673 },
  { id: 23, 'name': 'APEPDCL EV Station', 'address': 'MVP Colony, Visakhapatnam, Andhra Pradesh', 'lat': 17.7381, 'lng': 83.3323 },
  { id: 40, 'name': 'Ather Grid', 'address': 'Mysuru, Karnataka', 'lat': 12.2958, 'lng': 76.6394 },
  { id: 41, 'name': 'Tata Power', 'address': 'Coimbatore, Tamil Nadu', 'lat': 11.0168, 'lng': 76.9558 },
  { id: 42, 'name': 'EVRE', 'address': 'Trivandrum, Kerala', 'lat': 8.5241, 'lng': 76.9366 },
  { id: 43, 'name': 'ChargeGRID', 'address': 'Warangal, Telangana', 'lat': 17.9689, 'lng': 79.5941 },
  { id: 44, 'name': 'Sun Mobility', 'address': 'Vijayawada, Andhra Pradesh', 'lat': 16.5062, 'lng': 80.6480 },
  { id: 60, 'name': 'Ather Grid', 'address': 'Port Blair, Andaman and Nicobar Islands', 'lat': 11.6234, 'lng': 92.7265 },
  { id: 63, 'name': 'KSEB Charging', 'address': 'Kavaratti, Lakshadweep', 'lat': 10.5667, 'lng': 72.6417 },
  { id: 64, 'name': 'Puducherry EV', 'address': 'White Town, Puducherry', 'lat': 11.9338, 'lng': 79.8329 },

  // East India
  { id: 13, name: 'NKDA EV Charging', address: 'New Town, Kolkata, West Bengal', lat: 22.5786, lng: 88.4728 },
  { id: 14, name: 'Tata Power EZ Charge', address: 'Patia, Bhubaneswar, Odisha', lat: 20.3544, lng: 85.8189 },
  { id: 15, name: 'Charge Now', address: 'Dispur, Guwahati, Assam', lat: 26.1367, lng: 91.7929 },
  { id: 24, 'name': 'Bihar EV Charge', 'address': 'Fraser Road, Patna, Bihar', 'lat': 25.6096, 'lng': 85.1393 },
  { id: 25, 'name': 'JSEB EV Station', 'address': 'Ranchi, Jharkhand', 'lat': 23.3441, 'lng': 85.3096 },
  { id: 26, 'name': 'Urja Arun', 'address': 'Itanagar, Arunachal Pradesh', 'lat': 27.0844, 'lng': 93.6053 },
  { id: 27, 'name': 'PowerGrid EV', 'address': 'Imphal, Manipur', 'lat': 24.8170, 'lng': 93.9368 },
  { id: 28, 'name': 'Meghalaya Power', 'address': 'Shillong, Meghalaya', 'lat': 25.5788, 'lng': 91.8933 },
  { id: 29, 'name': 'Mizoram EV Grid', 'address': 'Aizawl, Mizoram', 'lat': 23.7271, 'lng': 92.7176 },
  { id: 30, 'name': 'Naga Power', 'address': 'Kohima, Nagaland', 'lat': 25.6749, 'lng': 94.1100 },
  { id: 31, 'name': 'TSECL EV', 'address': 'Agartala, Tripura', 'lat': 23.8315, 'lng': 91.2868 },
  { id: 32, 'name': 'Sikkim Renewable', 'address': 'Gangtok, Sikkim', 'lat': 27.3389, 'lng': 88.6065 },
  { id: 45, 'name': 'EV Plugs', 'address': 'Jamshedpur, Jharkhand', 'lat': 22.8046, 'lng': 86.2029 },
  { id: 46, 'name': 'Ather Grid', 'address': 'Howrah, West Bengal', 'lat': 22.5958, 'lng': 88.2636 },
  { id: 47, 'name': 'Statiq', 'address': 'Cuttack, Odisha', 'lat': 20.4625, 'lng': 85.8830 },

  // Central India
  { id: 16, name: 'MP Metro EV Charge', address: 'MP Nagar, Bhopal, Madhya Pradesh', lat: 23.2333, lng: 77.4333 },
  { id: 17, name: 'NREDCAP EV Station', address: 'Raipur, Chhattisgarh', lat: 21.2514, lng: 81.6296 },
  { id: 48, 'name': 'EESL', 'address': 'Indore, Madhya Pradesh', 'lat': 22.7196, 'lng': 75.8577 },
  { id: 49, 'name': 'Tata Power', 'address': 'Gwalior, Madhya Pradesh', 'lat': 26.2183, 'lng': 78.1828 },
  { id: 50, 'name': 'ChargeZone', 'address': 'Bhilai, Chhattisgarh', 'lat': 21.2144, 'lng': 81.3385 }
];


const createMarkerIcon = (color = 'green', glowColor = 'lime') => {
  const iconHtml = `
    <div class="relative flex items-center justify-center">
      <div class="animate-pulse absolute w-8 h-8 rounded-full blur-md opacity-75" style="background-color: ${glowColor};"></div>
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="${color}" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="relative z-10 lucide lucide-map-pin">
        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
        <circle cx="12" cy="10" r="3"/>
      </svg>
    </div>
  `;
  return L.divIcon({
    className: 'custom-marker-icon',
    html: iconHtml,
    iconSize: [24, 24],
    iconAnchor: [12, 24],
    popupAnchor: [0, -24],
  });
};

const stationIcon = createMarkerIcon('#7CFC00', 'rgba(124, 252, 0, 0.7)');
const userIcon = createMarkerIcon('#1E90FF', 'rgba(30, 144, 255, 0.7)');

// Haversine formula to calculate distance between two lat-lng points
const getDistance = (lat1: number, lon1: number, lat2: number, lon2: number) => {
  const R = 6371; // Radius of the earth in km
  const dLat = (lat2 - lat1) * (Math.PI / 180);
  const dLon = (lon2 - lon1) * (Math.PI / 180);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * (Math.PI / 180)) * Math.cos(lat2 * (Math.PI / 180)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const d = R * c; // Distance in km
  return d;
};


export default function MapInner({ filterNearby }: { filterNearby?: boolean }) {
  const { t } = useTranslation();
  const [userLocation, setUserLocation] = useState<[number, number] | null>(null);
  const [selectedStation, setSelectedStation] = useState<any | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isListOpen, setIsListOpen] = useState(false);
  const mapRef = useRef<L.Map | null>(null);
  const mapContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setUserLocation([position.coords.latitude, position.coords.longitude]);
      },
      () => {
        // Fallback location if geolocation fails or is denied (center of India)
        setUserLocation([20.5937, 78.9629]);
      }
    );
  }, []);

  const stations = useMemo(() => {
    if (filterNearby && userLocation) {
        return allStations.filter(station => {
            const distance = getDistance(userLocation[0], userLocation[1], station.lat, station.lng);
            return distance <= 100;
        });
    }
    return allStations;
  }, [userLocation, filterNearby]);


  useEffect(() => {
    if (mapContainerRef.current && userLocation) {
      if (mapRef.current) {
        mapRef.current.remove();
      }
      
      const map = L.map(mapContainerRef.current).setView(userLocation, 13);
      mapRef.current = map;

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        className: 'dark-tile-layer'
      }).addTo(map);

      // Add user marker
      if (userLocation[0] !== 20.5937) { // Only add user marker if it's not the fallback
        L.marker(userLocation, { icon: userIcon }).addTo(map)
          .bindPopup(`<div class="p-1 font-bold">${t('you_are_here')}</div>`);
      }

      // Add station markers
      stations.forEach(station => {
        const marker = L.marker([station.lat, station.lng], { icon: stationIcon }).addTo(map);
        
        const popupContent = `
          <div class="bg-card/70 backdrop-blur-sm rounded-lg p-3 text-foreground border-none w-52">
            <h3 class="font-bold font-headline text-primary">${station.name}</h3>
            <p class="text-xs text-muted-foreground">${station.address}</p>
            <div class="flex items-center gap-2 my-2 text-sm">
              <span class="font-semibold">${Math.floor(Math.random() * 5) + 1} / 5 ${t('slots_available')}</span>
            </div>
            <button id="book-slot-${station.id}" class="w-full mt-2 bg-primary text-primary-foreground px-2 py-1 rounded-md text-sm">
              ${t('book_slot')}
            </button>
          </div>
        `;
        
        marker.bindPopup(popupContent, {closeButton: false});

        marker.on('popupopen', () => {
            const bookButton = document.getElementById(`book-slot-${station.id}`);
            bookButton?.addEventListener('click', () => {
                handleBookSlot(station);
            });
        });
      });
      
      let allPoints: L.LatLngExpression[] = stations.map(s => [s.lat, s.lng] as L.LatLngExpression);
      if (userLocation[0] !== 20.5937) {
        allPoints.push(userLocation);
      }

      if (allPoints.length > 0) {
        const bounds = L.latLngBounds(allPoints);
        if (bounds.isValid()) {
           map.fitBounds(bounds, { padding: [50, 50] });
        }
      }
    }
  }, [userLocation, t, stations]);

  const handleBookSlot = (station: any) => {
    setSelectedStation(station);
    setIsModalOpen(true);
  };

  const availableSlots = useMemo(() => selectedStation ? Math.floor(Math.random() * 5) + 1 : 0, [selectedStation]);

  if (!userLocation) {
     return (
        <div className="flex h-full w-full items-center justify-center bg-background">
            <div className="text-center text-muted-foreground">
                <Loader className="mx-auto h-16 w-16 animate-spin text-primary" />
                <p className="mt-4 font-headline text-lg">${t('getting_location')}</p>
            </div>
        </div>
     )
  }

  return (
    <div className="h-full w-full relative">
      <div ref={mapContainerRef} className="h-full w-full rounded-lg" />
      
      {filterNearby && (
        <>
            <motion.div
              className="absolute top-4 right-4 z-[401]"
              animate={{
                scale: [1, 1.2, 1, 1.2, 1],
                transition: { duration: 2, repeat: 2, ease: "easeInOut", delay: 1 }
              }}
            >
              <Button
                  size="icon"
                  className="rounded-full w-12 h-12 bg-accent text-accent-foreground shadow-lg"
                  onClick={() => setIsListOpen(!isListOpen)}
              >
                  <List />
              </Button>
            </motion.div>
            <AnimatePresence>
                {isListOpen && (
                    <motion.div
                        initial={{ opacity: 0, x: 100 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 100 }}
                        className="absolute top-0 right-0 z-[400] h-full w-full max-w-sm"
                    >
                    <Card className="h-full bg-background/90 backdrop-blur-lg border-l-2 border-primary/20 rounded-l-none">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 font-headline text-primary">
                                <MapPin /> {t('nearby_stations')}
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="h-[calc(100%-4rem)] overflow-y-auto">
                            <div className="space-y-4">
                                {stations.map(station => (
                                    <div key={station.id} className="p-3 rounded-lg bg-card/50">
                                        <h3 className="font-bold">{station.name}</h3>
                                        <p className="text-sm text-muted-foreground">{station.address}</p>
                                         <p className="text-xs text-primary font-semibold mt-1">
                                            {getDistance(userLocation[0], userLocation[1], station.lat, station.lng).toFixed(2)} km away
                                        </p>
                                    </div>
                                ))}
                                {stations.length === 0 && (
                                    <p className="text-muted-foreground text-center py-8">{t('no_stations_within_100km')}</p>
                                )}
                            </div>
                        </CardContent>
                    </Card>
                     </motion.div>
                )}
            </AnimatePresence>
        </>
      )}

      {/* Booking Modal */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="bg-background/80 backdrop-blur-lg border-accent/30 text-foreground">
          <DialogHeader>
            <DialogTitle className="font-headline text-accent flex items-center gap-2">
              <MapPin /> {t('confirm_booking')}
            </DialogTitle>
            <DialogDescription>
              {t('you_are_about_to_book_a_charging_slot_at')} <span className="font-bold text-primary">{selectedStation?.name}</span>.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-2">
            <p><span className="font-semibold">{t('address')}:</span> {selectedStation?.address}</p>
            <p><span className="font-semibold">{t('available_slots')}:</span> {availableSlots}</p>
            <p className="text-sm text-muted-foreground pt-4">{t('this_is_a_demo')}</p>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsModalOpen(false)}>{t('cancel')}</Button>
            <Button onClick={() => setIsModalOpen(false)} className="shadow-accent/40 shadow-md">{t('confirm')}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <style jsx global>{`
        .leaflet-popup-content-wrapper {
          background: transparent;
          border-radius: 0.75rem;
          box-shadow: none;
          padding: 0;
        }
        .leaflet-popup-content {
          margin: 0 !important;
        }
        .leaflet-popup-tip-container {
          display: none;
        }
        .dark-tile-layer {
          filter: brightness(0.6) invert(1) contrast(3) hue-rotate(200deg) saturate(0.3) brightness(0.7);
        }
        .custom-marker-icon .relative svg {
          filter: drop-shadow(0 0 5px currentColor);
        }
        .leaflet-popup-content button[id^="book-slot-"] {
            background-color: hsl(var(--primary));
            color: hsl(var(--primary-foreground));
        }
      `}</style>
    </div>
  );
}
