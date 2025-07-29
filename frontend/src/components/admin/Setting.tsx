import { useState, useEffect } from 'react';
import Apis from '../../api/Apis';
import { toast } from 'react-toastify';
import { RestaurantStatus } from '../../types/Interfaces';

const Settings = () => {
    const [status, setStatus] = useState<RestaurantStatus>({
        isClosed: false,
        closureReason: ''
    });

    // Status beim Laden abrufen
    useEffect(() => {
        const fetchStatus = async () => {
            try {
                const currentStatus = await Apis.fetchRestaurantStatus();
                setStatus(currentStatus);
            } catch (error) {
                toast.error('Fehler beim Laden des Status');
            }
        };
        fetchStatus();
    }, []);

    // Einheitliche Update-Funktion
    const updateStatus = async (newStatus: RestaurantStatus) => {
        try {
            const updated = await Apis.updateRestaurantStatus(newStatus);
            setStatus(updated);
            toast.success(
                updated.isClosed
                    ? `Restaurant geschlossen${updated.closureReason ? ` (${updated.closureReason})` : ''}`
                    : 'Restaurant geöffnet'
            );

            setTimeout(() => {
                window.location.reload();
            }, 1000);

        } catch (error) {
            toast.error('Änderung konnte nicht gespeichert werden');
        }
    };

    return (
        <div className="max-w-md mx-auto p-6 bg-white rounded-lg shadow-md">
            <h2 className="text-2xl font-bold mb-6 text-gray-800 border-b pb-2">Restaurant Status</h2>

            <div className="space-y-4">
                {/* Status Card */}
                <div className={`p-4 rounded-lg transition-all ${status.isClosed ? 'bg-red-50 border-red-200' : 'bg-green-50 border-green-200'} border-2`}>
                    <div className="flex items-center justify-between">
                        <div>
                            <h3 className="font-medium text-gray-700">
                                {status.isClosed ? 'Geschlossen' : 'Geöffnet'}
                            </h3>
                            <p className="text-sm text-gray-600">
                                {status.isClosed
                                    ? 'Keine Bestellungen möglich'
                                    : 'Bestellungen sind aktiv'}
                            </p>
                        </div>
                        <button
                            onClick={() => updateStatus({
                                isClosed: !status.isClosed,
                                closureReason: status.closureReason
                            })}
                            className={`relative inline-flex items-center h-6 rounded-full w-11 transition-colors focus:outline-none ${status.isClosed ? 'bg-red-500' : 'bg-green-500'
                                }`}
                        >
                            <span
                                className={`inline-block w-4 h-4 transform transition-transform bg-white rounded-full ${status.isClosed ? 'translate-x-1' : 'translate-x-6'
                                    }`}
                            />
                        </button>
                    </div>

                </div>

                {/* Schließungsgrund */}
                <div className={`mt-3 transition-all ${status.isClosed ? 'max-h-0 opacity-0 overflow-hidden' : 'max-h-40 opacity-100'}`}>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Grund für Schließung
                    </label>
                    <input
                        type="text"
                        value={status.closureReason}
                        onChange={(e) => setStatus({ ...status, closureReason: e.target.value })}
                        onBlur={() => updateStatus(status)}
                        placeholder="Optional: Grund eingeben"
                        className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <p className="text-xs text-gray-500 mt-1">
                        Wird Kunden angezeigt, wenn sie versuchen zu bestellen
                    </p>
                </div>

                {status.isClosed && (
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Grund für Schließung
                        </label>
                        <p>{status.closureReason}</p>
                    </div>
                )}

            </div>
        </div>
    );
};

export default Settings;