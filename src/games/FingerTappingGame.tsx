
import { useState, useEffect } from 'react';
import { useHandData } from '../services/mockData';
import { HandVisualizer } from '../components/HandVisualizer';
import { Play, Trophy } from 'lucide-react';
import { cn } from '../lib/utils';

export function FingerTappingGame() {
    const { fingers } = useHandData();
    const [isPlaying, setIsPlaying] = useState(false);
    const [score, setScore] = useState(0);
    const [targetFinger, setTargetFinger] = useState<keyof typeof fingers | null>(null);
    const [timeLeft, setTimeLeft] = useState(30);
    const [feedback, setFeedback] = useState<'hit' | 'miss' | null>(null);

    // Game Loop
    useEffect(() => {
        if (!isPlaying) return;

        if (timeLeft <= 0) {
            setIsPlaying(false);
            setTargetFinger(null);
            return;
        }

        const timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
        return () => clearInterval(timer);
    }, [isPlaying, timeLeft]);

    // Target Generation
    useEffect(() => {
        if (isPlaying && !targetFinger) {
            const fingerKeys = Object.keys(fingers) as Array<keyof typeof fingers>;
            const randomFinger = fingerKeys[Math.floor(Math.random() * fingerKeys.length)];
            setTargetFinger(randomFinger);
        }
    }, [isPlaying, targetFinger, fingers]);

    // Input Check
    useEffect(() => {
        if (!isPlaying || !targetFinger) return;

        const currentValue = fingers[targetFinger];
        if (currentValue > 70) { // Threshold for "tap"
            setScore(s => s + 10);
            setFeedback('hit');
            setTargetFinger(null); // Will trigger next target
            setTimeout(() => setFeedback(null), 300);
        }
    }, [fingers, targetFinger, isPlaying]);

    const startGame = () => {
        setIsPlaying(true);
        setScore(0);
        setTimeLeft(30);
        setTargetFinger(null);
    };

    return (
        <div className="p-8 max-w-5xl mx-auto h-full flex flex-col">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900">Finger Tapping</h1>
                    <p className="text-slate-500">Tap the highlighted finger as fast as you can!</p>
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

            <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Game Area */}
                <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-8 flex flex-col items-center justify-center relative overflow-hidden">
                    {isPlaying ? (
                        <>
                            <div className="text-center mb-8">
                                <p className="text-2xl font-light text-slate-600 mb-2">Tap your</p>
                                <div className="text-5xl font-black text-indigo-500 uppercase tracking-wider capitalize animate-pulse">
                                    {targetFinger}
                                </div>
                            </div>

                            {/* Visual Feedback Overlay */}
                            {feedback === 'hit' && (
                                <div className="absolute inset-0 flex items-center justify-center bg-emerald-500/20 animate-in fade-in zoom-in duration-200">
                                    <div className="text-6xl font-black text-emerald-500 transform -rotate-12">NICE!</div>
                                </div>
                            )}
                        </>
                    ) : (
                        <div className="text-center">
                            {timeLeft === 0 ? (
                                <div className="mb-8">
                                    <Trophy className="w-20 h-20 text-yellow-400 mx-auto mb-4" />
                                    <h2 className="text-4xl font-bold text-slate-900 mb-2">Game Over!</h2>
                                    <p className="text-xl text-slate-500">Final Score: {score}</p>
                                </div>
                            ) : (
                                <div className="mb-8">
                                    <div className="w-20 h-20 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                        <Play className="w-10 h-10 text-indigo-500 ml-1" />
                                    </div>
                                    <h2 className="text-2xl font-bold text-slate-900">Ready to Play?</h2>
                                </div>
                            )}

                            <button
                                onClick={startGame}
                                className="bg-indigo-600 hover:bg-indigo-700 text-white text-xl font-bold py-4 px-12 rounded-full shadow-lg hover:shadow-indigo-500/25 transition-all transform hover:scale-105 active:scale-95"
                            >
                                {timeLeft === 0 ? 'Play Again' : 'Start Game'}
                            </button>
                        </div>
                    )}
                </div>

                {/* Real-time Hand Viz */}
                <div className="bg-slate-50 rounded-3xl border border-slate-200 p-8 flex flex-col items-center justify-center">
                    <HandVisualizer fingerData={fingers} />
                    <p className="mt-6 text-sm text-slate-400 text-center max-w-xs">
                        Real-time hand tracking is active. Ensure your device is calibrated.
                    </p>
                </div>
            </div>
        </div>
    );
}
