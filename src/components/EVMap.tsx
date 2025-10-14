
'use client';

import 'leaflet/dist/leaflet.css';
import React,
{
  useState,
  useEffect,
  useRef
} from 'react';
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap
} from 'react-leaflet';
import L from 'leaflet';
import {
  motion
} from 'framer-motion';
import {
  Button
} from './ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter
} from './ui/dialog';
import {
  BatteryCharging,
  MapPin,
  X
} from 'lucide-react';

// Station data
const stations = [{
  id: 1,
  name: 'Volta EV Charging',
  address: '123 Electric Ave, San Francisco, CA',
  lat: 37.7749,
  lng: -122.4194,
}, {
  id: 2,
  name: 'GreenCharge Point',
  address: '456 Power St, Oakland, CA',
  lat: 37.8044,
  lng: -122.2712,
}, {
  id: 3,
  name: 'Electron Hub',
  address: '789 Circuit Rd, Berkeley, CA',
  lat: 37.8715,
  lng: -122.273,
}, {
  id: 4,
  name: 'EV Fast & Go',
  address: '101 Kilowatt Ln, San Mateo, CA',
  lat: 37.5629,
  lng: -122.3255,
}, ];

const createMarkerIcon = (color = 'green', glowColor = 'lime') => {
  return L.divIcon({
    className: 'custom-marker-icon',
    html: `
      <div class="relative flex items-center justify-center">
        <div class="animate-pulse absolute w-8 h-8 bg-${glowColor}-500 rounded-full blur-md opacity-75"></div>
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="${color}" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="relative z-10 lucide lucide-map-pin">
          <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
          <circle cx="12" cy="10" r="3"/>
        </svg>
      </div>
    `,
    iconSize: [24, 24],
    iconAnchor: [12, 24],
    popupAnchor: [0, -24],
  });
};

const stationIcon = createMarkerIcon('#7CFC00', 'lime');
const userIcon = createMarkerIcon('#1E90FF', 'blue');


const AnimatedMarker = ({
  position,
  icon,
  children
}: {
  position: [number, number];icon: L.DivIcon;children: React.ReactNode;
}) => {
  const markerRef = useRef < L.Marker > (null);

  return (
    <motion.div initial= {{ scale: 0, opacity: 0 }}
    animate = {{ scale: 1, opacity: 1 }}
    transition = {{
        type: 'spring',
        stiffness: 260,
        damping: 20,
        delay: Math.random() * 0.5,
      }}>
      <Marker ref={markerRef} position={position} icon={icon}>
        {children}
      </Marker>
    </motion.div>
  );
};

const MapUpdater = ({
  userLocation,
  stations
}: {
  userLocation: [number, number] | null;stations: any[];
}) => {
  const map = useMap();
  useEffect(() => {
    if (!userLocation) return;

    const allPoints = [...stations.map(s => [s.lat, s.lng]), userLocation];
    const bounds = L.latLngBounds(allPoints as L.LatLngExpression[]);
    if (bounds.isValid()) {
      map.fitBounds(bounds, {
        padding: [50, 50]
      });
    }
  }, [userLocation, stations, map]);
  return null;
};

const EVMap = () => {
  const [userLocation, setUserLocation] = useState < [number, number] | null > (null);
  const [selectedStation, setSelectedStation] = useState < any | null > (null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const mapRef = useRef<L.Map | null>(null);

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setUserLocation([position.coords.latitude, position.coords.longitude]);
      },
      (error) => {
        console.error('Error getting user location:', error);
        // Default to SF if geolocation fails
        setUserLocation([37.7749, -122.4194]);
      }
    );
    return () => {
        if (mapRef.current) {
            mapRef.current.remove();
            mapRef.current = null;
        }
    }
  }, []);

  const handleBookSlot = (station: any) => {
    setSelectedStation(station);
    setIsModalOpen(true);
  };

  const availableSlots = React.useMemo(() => Math.floor(Math.random() * 5) + 1, [selectedStation]);

  if (!userLocation) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-background">
        <p className="text-muted-foreground">Getting your location...</p>
      </div>
    );
  }

  return (
    <>
      <MapContainer
        whenCreated={(mapInstance) => { mapRef.current = mapInstance }}
        center={userLocation}
        zoom={13}
        className="h-full w-full rounded-lg"
        zoomControl={false}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          className="dark-tile-layer" // Custom class for dark theme
        />

        <MapUpdater userLocation={userLocation} stations={stations} />

        {/* User Location Marker */}
        <AnimatedMarker position={userLocation} icon={userIcon}>
          <Popup>
            <div className="p-1 font-bold">You are here!</div>
          </Popup>
        </AnimatedMarker>

        {/* Station Markers */}
        {stations.map((station) => (
          <AnimatedMarker key={station.id} position={[station.lat, station.lng]} icon={stationIcon}>
            <Popup closeButton={false}>
              <div className="bg-card/70 backdrop-blur-sm rounded-lg p-3 text-foreground border-none w-52">
                <h3 className="font-bold font-headline text-primary">{station.name}</h3>
                <p className="text-xs text-muted-foreground">{station.address}</p>
                <div className="flex items-center gap-2 my-2 text-sm">
                  <BatteryCharging className="w-4 h-4 text-primary" />
                  <span className="font-semibold">{Math.floor(Math.random() * 5) + 1} / 5 Slots Available</span>
                </div>
                <Button size="sm" className="w-full mt-2" onClick={() => handleBookSlot(station)}>
                  Book Slot
                </Button>
              </div>
            </Popup>
          </AnimatedMarker>
        ))}
      </MapContainer>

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
        .custom-marker-icon {
          filter: drop-shadow(0 0 5px currentColor);
        }
      `}</style>
    </>
  );
};

export default EVMap;
