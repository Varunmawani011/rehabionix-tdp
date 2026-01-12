
import { useState, useEffect } from 'react';
import { useHandData } from '../services/mockData';
import { Shapes, Trophy } from 'lucide-react';
import { cn } from '../lib/utils';

interface Shape {
    id: string;
    name: string;
    targetGrip: number; // 0-100
    tolerance: number;
}

const SHAPES: Shape[] = [
    { id: 'cube', name: 'Cube', targetGrip: 30, tolerance: 10 },
    { id: 'sphere', name: 'Sphere', targetGrip: 60, tolerance: 10 },
    { id: 'pyramid', name: 'Pyramid', targetGrip: 90, tolerance: 10 },
];

export function ShapeMatchingGame() {
    const { gripStrength } = useHandData();
    const [isPlaying, setIsPlaying] = useState(false);
    const [score, setScore] = useState(0);
    const [targetShape, setTargetShape] = useState<Shape | null>(null);
    const [timeLeft, setTimeLeft] = useState(60);
    const [matchProgress, setMatchProgress] = useState(0); // 0-100

    // Game Timer
    useEffect(() => {
        if (!isPlaying) return;
        if (timeLeft <= 0) {
            setIsPlaying(false);
            setTargetShape(null);
            return;
        }
        const timer = setInterval(() => setTimeLeft(p => p - 1), 1000);
        return () => clearInterval(timer);
    }, [isPlaying, timeLeft]);

    // Target Generator
    useEffect(() => {
        if (isPlaying && !targetShape) {
            setTargetShape(SHAPES[Math.floor(Math.random() * SHAPES.length)]);
            setMatchProgress(0);
        }
    }, [isPlaying, targetShape]);

    // Match Checking logic
    useEffect(() => {
        if (!isPlaying || !targetShape) return;

        const checkInterval = setInterval(() => {
            const diff = Math.abs(gripStrength - targetShape.targetGrip);

            if (diff <= targetShape.tolerance) {
                setMatchProgress(prev => {
                    const next = prev + 5; // Fill up by 5% per 100ms
                    if (next >= 100) {
                        setScore(s => s + 20);
                        setTargetShape(null); // Trigger next shape
                        return 0;
                    }
                    return next;
                });
            } else {
                setMatchProgress(prev => Math.max(0, prev - 5)); // Decay if loose grip
            }
        }, 100);

        return () => clearInterval(checkInterval);
    }, [isPlaying, gripStrength, targetShape]);

    const startGame = () => {
        setIsPlaying(true);
        setScore(0);
        setTimeLeft(60);
        setTargetShape(null);
    };

    return (
        <div className="p-8 max-w-5xl mx-auto h-full flex flex-col">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900">Shape Match</h1>
                    <p className="text-slate-500">Maintain the correct grip strength to form the shape!</p>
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
                {isPlaying && targetShape ? (
                    <div className="relative flex flex-col items-center">
                        {/* Target Outline */}
                        <div className="relative w-64 h-64 border-4 border-slate-200 rounded-3xl flex items-center justify-center overflow-hidden">
                            <div
                                className="absolute bottom-0 w-full bg-indigo-500 transition-all duration-100"
                                style={{ height: `${matchProgress}%` }}
                            />
                            <span className="relative z-10 text-4xl font-bold text-slate-400 mix-blend-multiply opacity-50">
                                {targetShape.name}
                            </span>
                        </div>

                        {/* Guidance */}
                        <div className="mt-8 text-center max-w-sm">
                            <p className="text-xl font-medium text-slate-700 mb-2">Target Grip: {targetShape.targetGrip}%</p>

                            {/* Visual Bar centered around target */}
                            <div className="w-full h-4 bg-slate-200 rounded-full relative overflow-hidden">
                                {/* Target Zone */}
                                <div
                                    className="absolute h-full bg-emerald-300 opacity-50"
                                    style={{
                                        left: `${targetShape.targetGrip - targetShape.tolerance}%`,
                                        width: `${targetShape.tolerance * 2}%`
                                    }}
                                />
                                {/* Current Indicator */}
                                <div
                                    className="absolute h-full w-2 bg-slate-800 transition-all duration-75"
                                    style={{ left: `${gripStrength}%` }}
                                />
                            </div>

                            <p className="mt-2 text-sm text-slate-400">
                                {gripStrength < targetShape.targetGrip - targetShape.tolerance && "Squeeze harder..."}
                                {gripStrength > targetShape.targetGrip + targetShape.tolerance && "Relax a bit..."}
                                {Math.abs(gripStrength - targetShape.targetGrip) <= targetShape.tolerance && "HOLD IT!"}
                            </p>
                        </div>
                    </div>
                ) : (
                    <div className="text-center bg-white p-12 rounded-3xl shadow-sm border border-slate-200 max-w-lg w-full">
                        {timeLeft === 0 ? (
                            <div className="mb-8">
                                <Trophy className="w-20 h-20 text-yellow-400 mx-auto mb-4" />
                                <h2 className="text-4xl font-bold text-slate-900 mb-2">Finished!</h2>
                                <p className="text-xl text-slate-500">Final Score: {score}</p>
                            </div>
                        ) : (
                            <div className="mb-8">
                                <div className="w-20 h-20 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <Shapes className="w-10 h-10 text-indigo-500" />
                                </div>
                                <h2 className="text-2xl font-bold text-slate-900 mb-2">Shape Shifter</h2>
                                <p className="text-slate-500">Control your grip strength precisely to match the target shape.</p>
                            </div>
                        )}

                        <button
                            onClick={startGame}
                            className="bg-indigo-600 hover:bg-indigo-700 text-white text-xl font-bold py-4 px-12 rounded-full shadow-lg hover:shadow-indigo-500/25 transition-all transform hover:scale-105 active:scale-95"
                        >
                            {timeLeft === 0 ? 'Play Again' : 'Start Training'}
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
