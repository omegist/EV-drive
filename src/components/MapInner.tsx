
'use client';

import 'leaflet/dist/leaflet.css';
import React, { useState, useEffect, useMemo, useRef } from 'react';
import L from 'leaflet';
import { motion } from 'framer-motion';
import { Button } from './ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from './ui/dialog';
import { BatteryCharging, MapPin, Loader } from 'lucide-react';

// Indian EV Charging Station data
const stations = [
  // North India
  { id: 1, name: 'ChargeGrid Hub Delhi', address: 'Connaught Place, New Delhi, Delhi', lat: 28.6324, lng: 77.2167 },
  { id: 2, name: 'Statiq EV Charging', address: 'Sector 18, Noida, Uttar Pradesh', lat: 28.5706, lng: 77.3261 },
  { id: 3, name: 'Volttic EV Charging', address: 'Sector 29, Gurgaon, Haryana', lat: 28.4673, lng: 77.0653 },
  { id: 4, name: 'Tata Power EZ Charge', address: 'Sector 17, Chandigarh', lat: 30.7415, lng: 76.7766 },
  { id: 5, name: 'Jaipur EV Point', address: 'C-Scheme, Jaipur, Rajasthan', lat: 26.9037, lng: 75.7930 },

  // West India
  { id: 6, name: 'Magenta ChargeGrid', address: 'Bandra Kurla Complex, Mumbai, Maharashtra', lat: 19.0689, lng: 72.8693 },
  { id: 7, name: 'Ather Grid Pune', address: 'Koregaon Park, Pune, Maharashtra', lat: 18.5362, lng: 73.8938 },
  { id: 8, name: 'Adani EV Charging', address: 'SG Highway, Ahmedabad, Gujarat', lat: 23.0380, lng: 72.5083 },

  // South India
  { id: 9, name: 'Bescom EV Charging', address: 'Indiranagar, Bengaluru, Karnataka', lat: 12.9784, lng: 77.6408 },
  { id: 10, name: 'Zeon Charging', address: 'T. Nagar, Chennai, Tamil Nadu', lat: 13.0400, lng: 80.2435 },
  { id: 11, name: 'Fortum Charge & Drive', address: 'Hitech City, Hyderabad, Telangana', lat: 17.4486, lng: 78.3908 },
  { id: 12, name: 'Relux Electric', address: 'Kochi, Kerala', lat: 9.9312, lng: 76.2673 },

  // East India
  { id: 13, name: 'NKDA EV Charging', address: 'New Town, Kolkata, West Bengal', lat: 22.5786, lng: 88.4728 },
  { id: 14, name: 'Tata Power EZ Charge', address: 'Patia, Bhubaneswar, Odisha', lat: 20.3544, lng: 85.8189 },
  { id: 15, name: 'Charge Now', address: 'Dispur, Guwahati, Assam', lat: 26.1367, lng: 91.7929 },

  // Central India
  { id: 16, name: 'MP Metro EV Charge', address: 'MP Nagar, Bhopal, Madhya Pradesh', lat: 23.2333, lng: 77.4333 },
  { id: 17, name: 'NREDCAP EV Station', address: 'Raipur, Chhattisgarh', lat: 21.2514, lng: 81.6296 }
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


export default function MapInner() {
  const [userLocation, setUserLocation] = useState<[number, number] | null>(null);
  const [selectedStation, setSelectedStation] = useState<any | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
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

  useEffect(() => {
    if (mapContainerRef.current && userLocation && !mapRef.current) {
      const map = L.map(mapContainerRef.current).setView(userLocation, 13);
      mapRef.current = map;

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        className: 'dark-tile-layer'
      }).addTo(map);

      // Add user marker
      L.marker(userLocation, { icon: userIcon }).addTo(map)
        .bindPopup('<div class="p-1 font-bold">You are here!</div>');

      // Add station markers
      stations.forEach(station => {
        const marker = L.marker([station.lat, station.lng], { icon: stationIcon }).addTo(map);
        
        const popupContent = `
          <div class="bg-card/70 backdrop-blur-sm rounded-lg p-3 text-foreground border-none w-52">
            <h3 class="font-bold font-headline text-primary">${station.name}</h3>
            <p class="text-xs text-muted-foreground">${station.address}</p>
            <div class="flex items-center gap-2 my-2 text-sm">
              <span class="font-semibold">${Math.floor(Math.random() * 5) + 1} / 5 Slots Available</span>
            </div>
            <button id="book-slot-${station.id}" class="w-full mt-2 bg-primary text-primary-foreground px-2 py-1 rounded-md text-sm">
              Book Slot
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
      
      const allPoints: L.LatLngExpression[] = [...stations.map(s => [s.lat, s.lng] as L.LatLngExpression), userLocation];
      const bounds = L.latLngBounds(allPoints);
      if (bounds.isValid()) {
         map.fitBounds(bounds, { padding: [50, 50] });
      }
    }

    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, [userLocation]);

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
                <p className="mt-4 font-headline text-lg">Getting Location...</p>
            </div>
        </div>
     )
  }

  return (
    <>
      <div ref={mapContainerRef} className="h-full w-full rounded-lg" />
      
      {/* Booking Modal */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="bg-background/80 backdrop-blur-lg border-accent/30 text-foreground">
          <DialogHeader>
            <DialogTitle className="font-headline text-accent flex items-center gap-2">
              <MapPin /> Confirm Booking
            </DialogTitle>
            <DialogDescription>
              You are about to book a charging slot at <span className="font-bold text-primary">{selectedStation?.name}</span>.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-2">
            <p><span className="font-semibold">Address:</span> {selectedStation?.address}</p>
            <p><span className="font-semibold">Available Slots:</span> {availableSlots}</p>
            <p className="text-sm text-muted-foreground pt-4">This is a demo. Clicking confirm will not create a real booking.</p>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button onClick={() => setIsModalOpen(false)} className="shadow-accent/40 shadow-md">Confirm</Button>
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
        .leaflet-popup-content #book-slot-1,
        .leaflet-popup-content #book-slot-2,
        .leaflet-popup-content #book-slot-3,
        .leaflet-popup-content #book-slot-4,
        .leaflet-popup-content #book-slot-5,
        .leaflet-popup-content #book-slot-6,
        .leaflet-popup-content #book-slot-7,
        .leaflet-popup-content #book-slot-8,
        .leaflet-popup-content #book-slot-9,
        .leaflet-popup-content #book-slot-10,
        .leaflet-popup-content #book-slot-11,
        .leaflet-popup-content #book-slot-12,
        .leaflet-popup-content #book-slot-13,
        .leaflet-popup-content #book-slot-14,
        .leaflet-popup-content #book-slot-15,
        .leaflet-popup-content #book-slot-16,
        .leaflet-popup-content #book-slot-17 {
            background-color: hsl(var(--primary));
            color: hsl(var(--primary-foreground));
        }
      `}</style>
    </>
  );

    
