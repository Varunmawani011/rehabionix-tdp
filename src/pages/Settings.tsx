
import { useState, useEffect } from 'react';
import { Save, User, Laptop, Plus, Users } from 'lucide-react';

interface PatientProfile {
    id: string; // unique ID
    name: string;
    age: string;
    gender: string;
    contact: string;
    address: string;
    disability: string;
}

const DEFAULT_PATIENT: PatientProfile = {
    id: 'PT-' + new Date().getFullYear() + '-001',
    name: 'New Patient',
    age: '',
    gender: 'male',
    contact: '',
    address: '',
    disability: ''
};

export function Settings() {
    const [savedPatients, setSavedPatients] = useState<PatientProfile[]>([]);
    const [currentPatient, setCurrentPatient] = useState<PatientProfile>(DEFAULT_PATIENT);

    // Load from localStorage on mount
    useEffect(() => {
        const savedList = localStorage.getItem('savedPatients');
        const activePatient = localStorage.getItem('patientData');

        if (savedList) {
            setSavedPatients(JSON.parse(savedList));
        }

        if (activePatient) {
            setCurrentPatient(JSON.parse(activePatient));
        }
    }, []);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setCurrentPatient(prev => ({ ...prev, [name]: value }));
    };

    const handlePatientSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const selectedId = e.target.value;
        if (selectedId === 'new') {
            const newProfile = {
                ...DEFAULT_PATIENT,
                id: 'PT-' + new Date().getFullYear() + '-' + String(savedPatients.length + 1).padStart(3, '0')
            };
            setCurrentPatient(newProfile);
        } else {
            const found = savedPatients.find(p => p.id === selectedId);
            if (found) setCurrentPatient(found);
        }
    };

    const saveToStorage = (profile: PatientProfile, list: PatientProfile[]) => {
        localStorage.setItem('patientData', JSON.stringify(profile));
        localStorage.setItem('savedPatients', JSON.stringify(list));
    };

    const handleSaveUpdate = () => {
        // Update existing in list
        const updatedList = savedPatients.map(p => p.id === currentPatient.id ? currentPatient : p);

        // If not found in list (e.g. was just created but not explicitly "saved as new" yet, or list empty), add it
        const exists = savedPatients.some(p => p.id === currentPatient.id);
        const finalList = exists ? updatedList : [...savedPatients, currentPatient];

        setSavedPatients(finalList);
        saveToStorage(currentPatient, finalList);
        alert('Patient profile updated successfully!');
    };

    const handleSaveAsNew = () => {
        // Generate new ID to avoid conflict
        const newId = 'PT-' + new Date().getFullYear() + '-' + String(savedPatients.length + 1).padStart(3, '0');
        const newProfile = { ...currentPatient, id: newId };

        const newList = [...savedPatients, newProfile];
        setSavedPatients(newList);
        setCurrentPatient(newProfile);
        saveToStorage(newProfile, newList);
        alert('New patient profile created!');
    };

    return (
        <div className="p-8 max-w-4xl mx-auto">
            <header className="mb-8 flex justify-between items-start">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900">Settings</h1>
                    <p className="text-slate-500">Manage patient profiles and device configuration.</p>
                </div>
            </header>

            <div className="space-y-6">
                {/* Profile Selector */}
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <Users className="w-5 h-5 text-slate-500" />
                        <span className="font-medium text-slate-700">Select Patient:</span>
                    </div>
                    <select
                        className="px-4 py-2 rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 min-w-[200px]"
                        value={savedPatients.some(p => p.id === currentPatient.id) ? currentPatient.id : 'new'}
                        onChange={handlePatientSelect}
                    >
                        <option value="new">+ Create New Patient</option>
                        {savedPatients.map(p => (
                            <option key={p.id} value={p.id}>{p.name} ({p.id})</option>
                        ))}
                    </select>
                </div>

                {/* User Profile Form */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                    <div className="flex items-center gap-4 mb-6">
                        <div className="p-3 bg-indigo-50 rounded-xl">
                            <User className="w-6 h-6 text-indigo-500" />
                        </div>
                        <div>
                            <h3 className="text-lg font-bold text-slate-900">Patient Profile</h3>
                            <p className="text-sm text-slate-500">
                                {savedPatients.some(p => p.id === currentPatient.id) ? 'Editing existing profile' : 'Creating new profile'}
                            </p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
                            <input
                                name="name"
                                type="text"
                                className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                value={currentPatient.name}
                                onChange={handleChange}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Patient ID</label>
                            <input
                                name="id"
                                type="text"
                                className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-slate-50"
                                value={currentPatient.id}
                                disabled
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Age</label>
                            <input
                                name="age"
                                type="number"
                                className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                value={currentPatient.age}
                                onChange={handleChange}
                                placeholder="e.g. 35"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Gender</label>
                            <select
                                name="gender"
                                className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                value={currentPatient.gender}
                                onChange={handleChange}
                            >
                                <option value="male">Male</option>
                                <option value="female">Female</option>
                                <option value="other">Other</option>
                                <option value="prefer-not-to-say">Prefer not to say</option>
                            </select>
                        </div>
                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-slate-700 mb-1">Contact Number</label>
                            <input
                                name="contact"
                                type="tel"
                                className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                value={currentPatient.contact}
                                onChange={handleChange}
                                placeholder="+1 (555) 000-0000"
                            />
                        </div>
                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-slate-700 mb-1">Address</label>
                            <textarea
                                name="address"
                                className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 h-20"
                                value={currentPatient.address}
                                onChange={handleChange}
                                placeholder="123 Rehab St, Recovery City"
                            />
                        </div>
                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-slate-700 mb-1">Disability Type / Diagnosis</label>
                            <textarea
                                name="disability"
                                className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 h-20"
                                value={currentPatient.disability}
                                onChange={handleChange}
                                placeholder="e.g. Stroke Activity, Carpal Tunnel Syndrome..."
                            />
                        </div>
                    </div>
                </div>

                {/* Device Settings */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                    <div className="flex items-center gap-4 mb-6">
                        <div className="p-3 bg-emerald-50 rounded-xl">
                            <Laptop className="w-6 h-6 text-emerald-500" />
                        </div>
                        <div>
                            <h3 className="text-lg font-bold text-slate-900">Device Configuration</h3>
                            <p className="text-sm text-slate-500">Calibrate and manage the soft robotic hand</p>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                            <div>
                                <p className="font-medium text-slate-900">Auto-Calibration</p>
                                <p className="text-sm text-slate-500">Automatically adjust sensors on startup</p>
                            </div>
                            <div className="w-12 h-6 bg-indigo-500 rounded-full relative cursor-pointer">
                                <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm" />
                            </div>
                        </div>
                        <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                            <div>
                                <p className="font-medium text-slate-900">Force Feedback</p>
                                <p className="text-sm text-slate-500">Enable haptic response during games</p>
                            </div>
                            <div className="w-12 h-6 bg-slate-200 rounded-full relative cursor-pointer">
                                <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm" />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="flex justify-end gap-4 pt-4">
                    <button
                        onClick={handleSaveAsNew}
                        className="flex items-center gap-2 bg-white border-2 border-slate-200 hover:border-slate-300 text-slate-600 hover:text-slate-800 font-bold py-3 px-6 rounded-xl transition-all"
                    >
                        <Plus className="w-5 h-5" />
                        Save as New
                    </button>
                    <button
                        onClick={handleSaveUpdate}
                        className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-8 rounded-xl transition-all shadow-lg hover:shadow-indigo-500/25"
                    >
                        <Save className="w-5 h-5" />
                        {savedPatients.some(p => p.id === currentPatient.id) ? 'Update Profile' : 'Save Profile'}
                    </button>
                </div>
            </div>
        </div>
    );
}
