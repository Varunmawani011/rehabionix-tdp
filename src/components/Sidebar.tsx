import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Gamepad2, Activity, Settings, Hand } from 'lucide-react';
import { cn } from '../lib/utils';

const navItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
    { icon: Gamepad2, label: 'Rehab Games', path: '/games' },
    { icon: Activity, label: 'Progress', path: '/progress' },
    { icon: Settings, label: 'Settings', path: '/settings' },
];

export function Sidebar() {
    return (
        <div className="h-screen w-64 bg-slate-900 text-white flex flex-col border-r border-slate-800">
            <div className="p-6 flex items-center gap-3 border-b border-slate-800">
                <div className="p-2 bg-indigo-500 rounded-lg">
                    <Hand className="w-6 h-6 text-white" />
                </div>
                <div>
                    <h1 className="font-bold text-lg">Rehabionix</h1>
                    <p className="text-xs text-slate-400">Rehabilitation System</p>
                </div>
            </div>

            <nav className="flex-1 p-4 space-y-2">
                {navItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) =>
                            cn(
                                "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200",
                                "hover:bg-slate-800 hover:text-indigo-400",
                                isActive
                                    ? "bg-indigo-500/10 text-indigo-400 font-medium shadow-[0_0_20px_rgba(99,102,241,0.15)] ring-1 ring-indigo-500/20"
                                    : "text-slate-400"
                            )
                        }
                    >
                        <item.icon className="w-5 h-5" />
                        <span>{item.label}</span>
                    </NavLink>
                ))}
            </nav>

            <div className="p-4 border-t border-slate-800">
                <SessionTimer />
            </div>
        </div>
    );
}

function SessionTimer() {
    const [seconds, setSeconds] = React.useState(0);

    React.useEffect(() => {
        const timer = setInterval(() => setSeconds(s => s + 1), 1000);
        return () => clearInterval(timer);
    }, []);

    const formatTime = (totalSeconds: number) => {
        const h = Math.floor(totalSeconds / 3600);
        const m = Math.floor((totalSeconds % 3600) / 60);
        const s = totalSeconds % 60;
        return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    };

    return (
        <div className="p-4 rounded-xl bg-slate-800/50 border border-slate-800">
            <p className="text-xs text-slate-400 mb-2">Session Duration</p>
            <p className="text-xl font-mono font-bold text-indigo-400">{formatTime(seconds)}</p>
        </div>
    );
}
