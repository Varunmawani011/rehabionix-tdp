
import { useState, useEffect } from 'react';
import { useHandData } from '../services/mockData';
import { Trophy, CircleDot } from 'lucide-react';
import { cn } from '../lib/utils';

export function GraspReleaseGame() {
    const { gripStrength } = useHandData();
    const [isPlaying, setIsPlaying] = useState(false);
    const [score, setScore] = useState(0);
    const [targetAction, setTargetAction] = useState<'grasp' | 'release'>('release');
    const [timeLeft, setTimeLeft] = useState(45);
    const [holdingTime, setHoldingTime] = useState(0); // How long checking condition

    // Game Loop
    useEffect(() => {
        if (!isPlaying) return;

        if (timeLeft <= 0) {
            setIsPlaying(false);
            return;
        }

        const timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
        return () => clearInterval(timer);
    }, [isPlaying, timeLeft]);

    // Rhythm Generator
    useEffect(() => {
        if (!isPlaying) return;

        // Switch target every 3 seconds
        const rhythm = setInterval(() => {
            setTargetAction(prev => prev === 'grasp' ? 'release' : 'grasp');
            setHoldingTime(0);
        }, 3000);

        return () => clearInterval(rhythm);
    }, [isPlaying]);

    // Score Checking
    useEffect(() => {
        if (!isPlaying) return;

        const checkInterval = setInterval(() => {
            const isGrasping = gripStrength > 60;
            const isReleased = gripStrength < 30;

            const success = (targetAction === 'grasp' && isGrasping) ||
                (targetAction === 'release' && isReleased);

            if (success) {
                setHoldingTime(prev => prev + 100);
                if (holdingTime % 500 === 0 && holdingTime > 0) { // Points every 0.5s held
                    setScore(s => s + 5);
                }
            }
        }, 100);

        return () => clearInterval(checkInterval);
    }, [isPlaying, gripStrength, targetAction, holdingTime]);

    const startGame = () => {
        setIsPlaying(true);
        setScore(0);
        setTimeLeft(45);
        setTargetAction('release');
    };

    return (
        <div className="p-8 max-w-5xl mx-auto h-full flex flex-col">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900">Grasp & Release</h1>
                    <p className="text-slate-500">Follow the rhythm: Squeeze or Relax!</p>
                </div>
                <div className="flex gap-6 text-xl font-mono">
                    <div className="bg-slate-100 px-4 py-2 rounded-xl">
                        <span className="text-slate-500 mr-2">Time:</span>
                        <span className={cn("font-bold", timeLeft < 10 ? "text-red-500" : "text-slate-900")}>
                            {timeLeft}s
                        </span>
                    </div>
                    <div className="bg-indigo-50 px-4 py-2 rounded-xl">
                        <span className="text-indigo-400 mr-2">Score:</span>
                        <span className="font-bold text-indigo-600">{score}</span>
                    </div>
                </div>
            </div>

            <div className="flex-1 flex flex-col items-center justify-center">
                {isPlaying ? (
                    <div className="relative w-96 h-96 flex items-center justify-center">
                        {/* Base Circle */}
                        <div className={cn(
                            "absolute inset-0 rounded-full border-4 transition-all duration-500",
                            targetAction === 'grasp' ? 'border-indigo-200 bg-indigo-50' : 'border-emerald-200 bg-emerald-50'
                        )} />

                        {/* Expanding/Contracting Circle based on Grip */}
                        <div
                            className={cn(
                                "rounded-full transition-all duration-200 flex items-center justify-center shadow-lg",
                                targetAction === 'grasp' ? 'bg-indigo-500' : 'bg-emerald-500'
                            )}
                            style={{
                                width: `${100 + (gripStrength * 2.5)}px`,
                                height: `${100 + (gripStrength * 2.5)}px`
                            }}
                        >
                            <span className="text-white font-bold text-xl">{Math.round(gripStrength)}%</span>
                        </div>

                        {/* Instruction Text */}
                        <div className="absolute -bottom-20 text-center">
                            <h2 className="text-4xl font-black uppercase tracking-widest text-slate-800">
                                {targetAction === 'grasp' ? 'SQUEEZE!' : 'RELAX'}
                            </h2>
                        </div>
                    </div>
                ) : (
                    <div className="text-center bg-white p-12 rounded-3xl shadow-sm border border-slate-200 max-w-lg w-full">
                        {timeLeft === 0 ? (
                            <div className="mb-8">
                                <Trophy className="w-20 h-20 text-yellow-400 mx-auto mb-4" />
                                <h2 className="text-4xl font-bold text-slate-900 mb-2">Game Over!</h2>
                                <p className="text-xl text-slate-500">Final Score: {score}</p>
                            </div>
                        ) : (
                            <div className="mb-8">
                                <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <CircleDot className="w-10 h-10 text-emerald-500" />
                                </div>
                                <h2 className="text-2xl font-bold text-slate-900 mb-2">Rhythm Therapy</h2>
                                <p className="text-slate-500">Match the target: Squeeze to expand, relax to shrink.</p>
                            </div>
                        )}

                        <button
                            onClick={startGame}
                            className="bg-emerald-600 hover:bg-emerald-700 text-white text-xl font-bold py-4 px-12 rounded-full shadow-lg hover:shadow-emerald-500/25 transition-all transform hover:scale-105 active:scale-95"
                        >
                            {timeLeft === 0 ? 'Play Again' : 'Start Session'}
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
