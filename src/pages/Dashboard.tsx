
import { useState, useEffect } from 'react';
import { useHandData } from '../services/mockData';
import { HandVisualizer } from '../components/HandVisualizer';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { Activity, Battery, Zap, Power, User, Info } from 'lucide-react';
import { cn } from '../lib/utils'; // Import cn utility

export function Dashboard() {
    const { fingers, gripStrength, batteryLevel, isConnected, toggleConnection } = useHandData();
    const [patient, setPatient] = useState<any>(null);

    // Load Patient Data
    useEffect(() => {
        const saved = localStorage.getItem('patientData');
        if (saved) {
            setPatient(JSON.parse(saved));
        } else {
            // Default mock patient if nothing saved
            setPatient({
                name: 'Guest Patient',
                age: '35',
                gender: 'male',
                disability: 'Carpal Tunnel Syndrome'
            });
        }
    }, []); 3

    // Mock history data for the chart
    const historyData = [
        { time: '10s', value: isConnected ? 45 : 0 },
        { time: '8s', value: isConnected ? 52 : 0 },
        { time: '6s', value: isConnected ? 48 : 0 },
        { time: '4s', value: isConnected ? 70 : 0 },
        { time: '2s', value: isConnected ? 65 : 0 },
        { time: 'Now', value: gripStrength },
    ];

    return (
        <div className="p-8 max-w-7xl mx-auto">
            <header className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900">Dashboard</h1>
                    <p className="text-slate-500">Real-time Rehabilitation Monitoring</p>
                </div>
                <div className="flex items-center gap-4">
                    <button
                        onClick={toggleConnection}
                        className={cn(
                            "flex items-center gap-2 px-4 py-2 rounded-full border shadow-sm transition-all focus:outline-none focus:ring-2 focus:ring-offset-2",
                            isConnected
                                ? "bg-emerald-50 border-emerald-200 text-emerald-700 hover:bg-emerald-100 focus:ring-emerald-500"
                                : "bg-red-50 border-red-200 text-red-700 hover:bg-red-100 focus:ring-red-500"
                        )}
                    >
                        <Power className="w-4 h-4" />
                        <span className="text-sm font-medium">{isConnected ? 'Connected' : 'Disconnected'}</span>
                    </button>

                    <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-full border border-slate-200 shadow-sm">
                        <Battery className="w-4 h-4 text-slate-400" />
                        <span className="text-sm font-medium text-slate-600">{isConnected ? batteryLevel.toFixed(0) : '--'}%</span>
                    </div>
                </div>
            </header>

            {/* Patient Info Card */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 mb-8">
                <div className="flex items-start justify-between">
                    <div className="flex items-center gap-4">
                        <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-500">
                            <User className="w-8 h-8" />
                        </div>
                        <div>
                            <h2 className="text-xl font-bold text-slate-900">{patient?.name || 'Loading...'}</h2>
                            <div className="flex gap-4 text-sm text-slate-500 mt-1">
                                <span>ID: {patient?.id || 'PT-2024-001'}</span>
                                {patient?.age && <span>Age: {patient.age}</span>}
                                {patient?.gender && <span className="capitalize">{patient.gender}</span>}
                            </div>
                        </div>
                    </div>
                    <div className="text-right max-w-xs hidden sm:block">
                        <div className="flex items-center justify-end gap-2 text-slate-400 text-xs uppercase font-bold tracking-wider mb-1">
                            <Info className="w-3 h-3" />
                            Diagnosis
                        </div>
                        <p className="text-slate-700 font-medium">{patient?.disability || 'No diagnosis recorded'}</p>
                    </div>
                </div>
                {patient?.address && (
                    <div className="mt-4 pt-4 border-t border-slate-50 text-sm text-slate-500 flex gap-2">
                        <span className="font-medium text-slate-700">Contact:</span>
                        {patient.address}
                        {patient.contact && ` • ${patient.contact}`}
                    </div>
                )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                {/* Main Hand Viz */}
                <div className="lg:col-span-1 bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center">
                    <h3 className="text-lg font-semibold text-slate-800 mb-4 w-full">Hand Status</h3>
                    <div className={cn("flex-1 w-full flex items-center justify-center relative", !isConnected && "opacity-50 grayscale")}>
                        <HandVisualizer fingerData={fingers} className="w-full h-full" />
                        {!isConnected && (
                            <div className="absolute inset-0 flex items-center justify-center">
                                <span className="bg-white/80 backdrop-blur-sm px-4 py-2 rounded-lg text-slate-500 font-medium shadow-sm">
                                    Device Offline
                                </span>
                            </div>
                        )}
                    </div>
                </div>

                {/* Real-time Metrics */}
                <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="p-2 bg-indigo-50 rounded-lg">
                                <Zap className="w-5 h-5 text-indigo-500" />
                            </div>
                            <h3 className="text-lg font-semibold text-slate-800">Grip Strength</h3>
                        </div>
                        <div className="flex items-end gap-2 mb-2">
                            <span className="text-4xl font-bold text-slate-900">{isConnected ? Math.round(gripStrength) : 0}</span>
                            <span className="text-slate-400 mb-1">N</span>
                        </div>
                        <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                            <div
                                className="h-full bg-indigo-500 transition-all duration-300"
                                style={{ width: `${isConnected ? gripStrength : 0}%` }}
                            />
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="p-2 bg-emerald-50 rounded-lg">
                                <Activity className="w-5 h-5 text-emerald-500" />
                            </div>
                            <h3 className="text-lg font-semibold text-slate-800">Activity Level</h3>
                        </div>
                        <div className="h-32">
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={historyData}>
                                    <Line type="monotone" dataKey="value" stroke={isConnected ? "#10b981" : "#cbd5e1"} strokeWidth={2} dot={false} />
                                    <XAxis dataKey="time" hide />
                                    <YAxis hide domain={[0, 100]} />
                                    <Tooltip />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    {/* Detailed Finger Stats */}
                    <div className="md:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                        <h3 className="text-lg font-semibold text-slate-800 mb-4">Finger Flexion</h3>
                        <div className="space-y-4">
                            {Object.entries(fingers).map(([finger, value]) => (
                                <div key={finger} className="flex items-center gap-4">
                                    <span className="w-16 text-sm font-medium text-slate-500 capitalize">{finger}</span>
                                    <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                                        <div
                                            className={cn("h-full rounded-full transition-all duration-300", isConnected ? "bg-blue-500" : "bg-slate-300")}
                                            style={{ width: `${isConnected ? value : 0}%`, opacity: isConnected ? 0.5 + (value / 200) : 1 }}
                                        />
                                    </div>
                                    <span className="w-12 text-sm text-slate-600 text-right">{isConnected ? Math.round(value) : 0}%</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
