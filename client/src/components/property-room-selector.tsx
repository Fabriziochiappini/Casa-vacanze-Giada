import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Building, Bed, Users, Euro } from 'lucide-react';
import { useLanguage } from '@/contexts/language-context';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';

interface Property {
  id: number;
  name: string;
  beds24PropertyId: string;
  address: string;
}

interface Room {
  id: number;
  propertyId: number;
  name: string;
  beds24RoomId: string;
  maxGuests: number;
  basePrice: number;
}

interface PropertyRoomSelectorProps {
  onSelectionChange: (propertyId: number | null, roomId: number | null, roomData: Room | null) => void;
  selectedPropertyId: number | null;
  selectedRoomId: number | null;
}

export default function PropertyRoomSelector({ 
  onSelectionChange, 
  selectedPropertyId, 
  selectedRoomId 
}: PropertyRoomSelectorProps) {
  const { language, t } = useLanguage();
  const queryClient = useQueryClient();
  const [selectedProperty, setSelectedProperty] = useState<number | null>(selectedPropertyId);
  
  // Fetch properties
  const { data: properties, isLoading: propertiesLoading, error: propertiesError } = useQuery({
    queryKey: ['/api/properties'],
    queryFn: async () => {
      const response = await apiRequest('GET', '/api/properties');
      const data = await response.json() as Property[];
      return data;
    }
  });

  // Fetch rooms for selected property
  const { data: rooms, isLoading: roomsLoading } = useQuery({
    queryKey: ['/api/rooms', selectedProperty],
    queryFn: async () => {
      if (!selectedProperty) return [];
      console.log('Fetching rooms for property:', selectedProperty);
      const response = await apiRequest('GET', `/api/rooms?propertyId=${selectedProperty}`);
      const data = await response.json() as Room[];
      console.log('Rooms data:', data);
      return data;
    },
    enabled: !!selectedProperty
  });

  const handlePropertyChange = (propertyId: string) => {
    const propId = parseInt(propertyId);
    setSelectedProperty(propId);
    // Reset room selection when property changes
    onSelectionChange(propId, null, null);
    
    // Force refresh of rooms data
    queryClient.invalidateQueries({ queryKey: ['/api/rooms', propId] });
  };

  const handleRoomChange = (roomId: string) => {
    const rId = parseInt(roomId);
    const roomData = rooms?.find(r => r.id === rId) || null;
    onSelectionChange(selectedProperty, rId, roomData);
  };

  return (
    <Card className="bg-white/95 backdrop-blur-sm border-ocean-200 shadow-lg mb-6">
      <CardHeader>
        <CardTitle className="text-xl font-bold bg-gradient-to-r from-ocean-600 to-jade-600 bg-clip-text text-transparent flex items-center gap-2">
          <Building className="w-5 h-5 text-ocean-600" />
          {language === 'it' ? 'Seleziona Proprietà e Stanza' : 'Select Property and Room'}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Property Selector */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-ocean-700">
            {language === 'it' ? 'Proprietà' : 'Property'}
          </label>
          <Select 
            value={selectedProperty?.toString() || ''} 
            onValueChange={handlePropertyChange}
            disabled={propertiesLoading}
          >
            <SelectTrigger className="border-ocean-200 focus:border-ocean-400">
              <SelectValue placeholder={
                propertiesLoading 
                  ? (language === 'it' ? 'Caricamento...' : 'Loading...') 
                  : (language === 'it' ? 'Scegli una proprietà' : 'Choose a property')
              } />
            </SelectTrigger>
            <SelectContent>
              {propertiesError && (
                <div className="p-2 text-red-600 text-sm">Errore caricamento proprietà</div>
              )}
              {properties?.map(property => (
                <SelectItem key={property.id} value={property.id.toString()}>
                  <div className="flex items-center gap-2">
                    <Building className="w-4 h-4 text-ocean-600" />
                    <div>
                      <div className="font-medium">{property.name}</div>
                      <div className="text-xs text-gray-500">{property.address}</div>
                    </div>
                  </div>
                </SelectItem>
              ))}
              {!propertiesLoading && !properties?.length && (
                <div className="p-2 text-gray-500 text-sm">Nessuna proprietà trovata</div>
              )}
            </SelectContent>
          </Select>
        </div>

        {/* Room Selector */}
        {selectedProperty && (
          <div className="space-y-2">
            <label className="text-sm font-medium text-ocean-700">
              {language === 'it' ? 'Stanza' : 'Room'}
            </label>
            <Select 
              value={selectedRoomId?.toString() || ''} 
              onValueChange={handleRoomChange}
              disabled={roomsLoading || !rooms?.length}
            >
              <SelectTrigger className="border-ocean-200 focus:border-ocean-400">
                <SelectValue placeholder={
                  roomsLoading 
                    ? (language === 'it' ? 'Caricamento stanze...' : 'Loading rooms...') 
                    : !rooms?.length
                    ? (language === 'it' ? 'Nessuna stanza disponibile' : 'No rooms available')
                    : (language === 'it' ? 'Scegli una stanza' : 'Choose a room')
                } />
              </SelectTrigger>
              <SelectContent>
                {rooms?.map(room => (
                  <SelectItem key={room.id} value={room.id.toString()}>
                    <div className="flex items-center justify-between w-full">
                      <div className="flex items-center gap-2">
                        <Bed className="w-4 h-4 text-ocean-600" />
                        <div>
                          <div className="font-medium">{room.name}</div>
                          <div className="text-xs text-gray-500 flex items-center gap-2">
                            <Users className="w-3 h-3" />
                            {language === 'it' ? `Max ${room.maxGuests} ospiti` : `Max ${room.maxGuests} guests`}
                          </div>
                        </div>
                      </div>
                      <Badge variant="secondary" className="ml-2 bg-ocean-100 text-ocean-700">
                        <Euro className="w-3 h-3 mr-1" />
                        {room.basePrice / 100}/{language === 'it' ? 'notte' : 'night'}
                      </Badge>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}

        {/* Selected Room Info */}
        {selectedRoomId && rooms && (
          <div className="mt-4 p-3 bg-ocean-50 rounded-lg border border-ocean-200">
            {(() => {
              const selectedRoom = rooms.find(r => r.id === selectedRoomId);
              if (!selectedRoom) return null;
              
              return (
                <div className="space-y-2">
                  <div className="font-medium text-ocean-800 flex items-center gap-2">
                    <Bed className="w-4 h-4" />
                    {selectedRoom.name}
                  </div>
                  <div className="text-sm text-ocean-600 space-y-1">
                    <div className="flex items-center gap-2">
                      <Users className="w-3 h-3" />
                      <span>
                        {language === 'it' 
                          ? `Massimo ${selectedRoom.maxGuests} ospiti` 
                          : `Maximum ${selectedRoom.maxGuests} guests`}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Euro className="w-3 h-3" />
                      <span>
                        €{selectedRoom.basePrice / 100} {language === 'it' ? 'per notte' : 'per night'}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })()}
          </div>
        )}
      </CardContent>
    </Card>
  );
}