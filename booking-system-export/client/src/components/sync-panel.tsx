import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { RefreshCw, Check, X, Settings, ExternalLink, Clock, AlertCircle } from 'lucide-react';
import { useLanguage } from '../contexts/language-context';
import { useToast } from '../hooks/use-toast';

interface SyncPanelProps {
  onClose: () => void;
}

type Platform = 'beds24' | 'booking.com' | 'airbnb' | 'expedia' | 'vrbo' | 'custom';

interface SyncStatus {
  platform: Platform;
  lastSync?: Date;
  isActive: boolean;
  status: 'idle' | 'syncing' | 'success' | 'error';
  error?: string;
}

export function SyncPanel({ onClose }: SyncPanelProps) {
  const { t } = useLanguage();
  const { toast } = useToast();
  const [syncStatuses, setSyncStatuses] = useState<SyncStatus[]>([
    { platform: 'beds24', isActive: true, status: 'idle' }, // Attivo per default
    { platform: 'booking.com', isActive: false, status: 'idle' },
    { platform: 'airbnb', isActive: false, status: 'idle' },
    { platform: 'expedia', isActive: false, status: 'idle' },
    { platform: 'vrbo', isActive: false, status: 'idle' },
    { platform: 'custom', isActive: false, status: 'idle' },
  ]);
  const [isAutoSync, setIsAutoSync] = useState(false);
  const [autoSyncInterval, setAutoSyncInterval] = useState(30); // minutes

  const platformLabels: Record<Platform, string> = {
    'beds24': 'Beds24',
    'booking.com': 'Booking.com',
    'airbnb': 'Airbnb',
    'expedia': 'Expedia',
    'vrbo': 'VRBO',
    'custom': 'Custom API',
  };

  const platformColors: Record<Platform, string> = {
    'beds24': 'bg-green-600',
    'booking.com': 'bg-blue-600',
    'airbnb': 'bg-pink-600',
    'expedia': 'bg-yellow-600',
    'vrbo': 'bg-orange-600',
    'custom': 'bg-gray-600',
  };

  const testPlatformConnection = async (platform: Platform) => {
    setSyncStatuses(prev => 
      prev.map(status => 
        status.platform === platform 
          ? { ...status, status: 'syncing' }
          : status
      )
    );

    try {
      const response = await fetch(`/api/test/${platform}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      const data = await response.json();

      if (data.success) {
        setSyncStatuses(prev => 
          prev.map(status => 
            status.platform === platform 
              ? { ...status, status: 'success', error: undefined }
              : status
          )
        );
        
        toast({
          title: "Test connessione riuscito",
          description: data.message,
        });
      } else {
        throw new Error(data.message || 'Errore di connessione');
      }
    } catch (error) {
      setSyncStatuses(prev => 
        prev.map(status => 
          status.platform === platform 
            ? { ...status, status: 'error', error: error instanceof Error ? error.message : 'Errore sconosciuto' }
            : status
        )
      );
      
      toast({
        title: "Errore di connessione",
        description: `Impossibile connettersi a ${platformLabels[platform]}`,
        variant: "destructive",
      });
    }
  };

  const syncSinglePlatform = async (platform: Platform) => {
    setSyncStatuses(prev => 
      prev.map(status => 
        status.platform === platform 
          ? { ...status, status: 'syncing' }
          : status
      )
    );

    try {
      const response = await fetch(`/api/sync/${platform}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      const data = await response.json();

      if (data.success) {
        setSyncStatuses(prev => 
          prev.map(status => 
            status.platform === platform 
              ? { ...status, status: 'success', lastSync: new Date(), error: undefined }
              : status
          )
        );
        
        toast({
          title: "Sincronizzazione completata",
          description: `${platformLabels[platform]} sincronizzato con successo`,
        });
      } else {
        throw new Error(data.message || 'Errore di sincronizzazione');
      }
    } catch (error) {
      setSyncStatuses(prev => 
        prev.map(status => 
          status.platform === platform 
            ? { ...status, status: 'error', error: error instanceof Error ? error.message : 'Errore sconosciuto' }
            : status
        )
      );
      
      toast({
        title: "Errore di sincronizzazione",
        description: `Impossibile sincronizzare ${platformLabels[platform]}`,
        variant: "destructive",
      });
    }
  };

  const syncAllPlatforms = async () => {
    const activePlatforms = syncStatuses.filter(status => status.isActive);
    
    if (activePlatforms.length === 0) {
      toast({
        title: "Nessuna piattaforma attiva",
        description: "Attiva almeno una piattaforma per la sincronizzazione",
        variant: "destructive",
      });
      return;
    }

    // Set all active platforms to syncing
    setSyncStatuses(prev => 
      prev.map(status => 
        status.isActive 
          ? { ...status, status: 'syncing' }
          : status
      )
    );

    try {
      const response = await fetch('/api/sync/all', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      const data = await response.json();

      if (data.success) {
        setSyncStatuses(prev => 
          prev.map(status => 
            status.isActive 
              ? { ...status, status: 'success', lastSync: new Date(), error: undefined }
              : status
          )
        );
        
        toast({
          title: "Sincronizzazione completata",
          description: "Tutte le piattaforme sono state sincronizzate",
        });
      } else {
        throw new Error(data.message || 'Errore di sincronizzazione');
      }
    } catch (error) {
      setSyncStatuses(prev => 
        prev.map(status => 
          status.isActive 
            ? { ...status, status: 'error', error: error instanceof Error ? error.message : 'Errore sconosciuto' }
            : status
        )
      );
      
      toast({
        title: "Errore di sincronizzazione",
        description: "Errore durante la sincronizzazione delle piattaforme",
        variant: "destructive",
      });
    }
  };

  const togglePlatform = (platform: Platform) => {
    setSyncStatuses(prev => 
      prev.map(status => 
        status.platform === platform 
          ? { ...status, isActive: !status.isActive }
          : status
      )
    );
  };

  const getStatusIcon = (status: SyncStatus['status']) => {
    switch (status) {
      case 'syncing':
        return <RefreshCw className="w-4 h-4 text-blue-600 animate-spin" />;
      case 'success':
        return <Check className="w-4 h-4 text-green-600" />;
      case 'error':
        return <AlertCircle className="w-4 h-4 text-red-600" />;
      default:
        return <Clock className="w-4 h-4 text-gray-400" />;
    }
  };

  const formatLastSync = (lastSync?: Date) => {
    if (!lastSync) return 'Mai sincronizzato';
    
    const now = new Date();
    const diff = now.getTime() - lastSync.getTime();
    const minutes = Math.floor(diff / 60000);
    
    if (minutes < 1) return 'Appena sincronizzato';
    if (minutes < 60) return `${minutes} minuti fa`;
    
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours} ore fa`;
    
    const days = Math.floor(hours / 24);
    return `${days} giorni fa`;
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden"
      >
        {/* Header */}
        <div className="p-6 bg-gradient-to-r from-ocean-600 to-jade-600 text-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-white/20 rounded-xl">
                <RefreshCw className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-2xl font-bold">Sincronizzazione Booking</h2>
                <p className="text-ocean-100">Gestisci le connessioni con le piattaforme esterne</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-white/20 rounded-xl transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        <div className="p-6 max-h-[60vh] overflow-y-auto">
          {/* Auto Sync Settings */}
          <div className="mb-6 p-4 bg-gray-50 rounded-xl">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-2">
                <Settings className="w-5 h-5 text-gray-600" />
                <h3 className="font-semibold text-gray-900">Sincronizzazione Automatica</h3>
              </div>
              <button
                onClick={() => setIsAutoSync(!isAutoSync)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  isAutoSync ? 'bg-ocean-600' : 'bg-gray-200'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    isAutoSync ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
            
            {isAutoSync && (
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-600">Intervallo:</span>
                <select
                  value={autoSyncInterval}
                  onChange={(e) => setAutoSyncInterval(Number(e.target.value))}
                  className="px-3 py-1 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ocean-500"
                >
                  <option value={15}>15 minuti</option>
                  <option value={30}>30 minuti</option>
                  <option value={60}>1 ora</option>
                  <option value={180}>3 ore</option>
                  <option value={360}>6 ore</option>
                </select>
              </div>
            )}
          </div>

          {/* Platform List */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900">Piattaforme Booking</h3>
              <button
                onClick={syncAllPlatforms}
                disabled={syncStatuses.some(s => s.status === 'syncing')}
                className="flex items-center space-x-2 px-4 py-2 bg-ocean-600 text-white rounded-lg hover:bg-ocean-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <RefreshCw className="w-4 h-4" />
                <span>Sincronizza Tutto</span>
              </button>
            </div>

            {syncStatuses.map((status) => (
              <div
                key={status.platform}
                className={`p-4 rounded-xl border-2 transition-all ${
                  status.isActive 
                    ? 'border-ocean-300 bg-ocean-50' 
                    : 'border-gray-200 bg-white'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`w-3 h-3 rounded-full ${platformColors[status.platform]}`} />
                    <div>
                      <h4 className="font-medium text-gray-900">{platformLabels[status.platform]}</h4>
                      <p className="text-sm text-gray-500">{formatLastSync(status.lastSync)}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    {getStatusIcon(status.status)}
                    
                    <button
                      onClick={() => testPlatformConnection(status.platform)}
                      disabled={status.status === 'syncing'}
                      className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors disabled:opacity-50"
                      title="Test connessione"
                    >
                      <RefreshCw className="w-4 h-4" />
                    </button>
                    
                    <button
                      onClick={() => syncSinglePlatform(status.platform)}
                      disabled={status.status === 'syncing'}
                      className="p-2 text-gray-600 hover:text-ocean-600 hover:bg-ocean-50 rounded-lg transition-colors disabled:opacity-50"
                      title="Sincronizza"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </button>
                    
                    <button
                      onClick={() => togglePlatform(status.platform)}
                      className={`px-3 py-1 text-sm rounded-lg transition-colors ${
                        status.isActive
                          ? 'bg-ocean-600 text-white hover:bg-ocean-700'
                          : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                      }`}
                    >
                      {status.isActive ? 'Attiva' : 'Inattiva'}
                    </button>
                  </div>
                </div>
                
                {status.error && (
                  <div className="mt-2 p-2 bg-red-50 border border-red-200 rounded-lg">
                    <p className="text-sm text-red-700">{status.error}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-gray-50 border-t">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-600">
              Le credenziali API devono essere configurate nelle variabili d'ambiente
            </p>
            <button
              onClick={onClose}
              className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
            >
              Chiudi
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}