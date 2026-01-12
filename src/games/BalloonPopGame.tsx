
import { useState, useEffect } from 'react';
import { useHandData } from '../services/mockData';
import { PartyPopper, Trophy } from 'lucide-react';
import { cn } from '../lib/utils';

interface Balloon {
    id: number;
    x: number;
    y: number;
    finger: keyof typeof fingers_type_hint;
    color: string;
    speed: number;
    popped: boolean;
}

const fingers_type_hint = { thumb: 0, index: 0, middle: 0, ring: 0, little: 0 };
const FINGER_COLORS = {
    thumb: 'bg-red-500',
    index: 'bg-blue-500',
    middle: 'bg-green-500',
    ring: 'bg-yellow-500',
    little: 'bg-purple-500',
};

export function BalloonPopGame() {
    const { fingers } = useHandData();
    const [isPlaying, setIsPlaying] = useState(false);
    const [score, setScore] = useState(0);
    const [balloons, setBalloons] = useState<Balloon[]>([]);
    const [timeLeft, setTimeLeft] = useState(60);
    const [nextBalloonId, setNextBalloonId] = useState(0);

    // Game Timer
    useEffect(() => {
        if (!isPlaying) return;
        if (timeLeft <= 0) {
            setIsPlaying(false);
            setBalloons([]);
            return;
        }
        const timer = setInterval(() => setTimeLeft(p => p - 1), 1000);
        return () => clearInterval(timer);
    }, [isPlaying, timeLeft]);

    // Balloon Spawner
    useEffect(() => {
        if (!isPlaying) return;

        const spawner = setInterval(() => {
            if (balloons.length < 5) {
                const fingerKeys = Object.keys(fingers_type_hint) as Array<keyof typeof fingers_type_hint>;
                const finger = fingerKeys[Math.floor(Math.random() * fingerKeys.length)];

                setBalloons(prev => [...prev, {
                    id: nextBalloonId,
                    x: Math.random() * 80 + 10, // 10% to 90%
                    y: 110, // Start below screen
                    finger,
                    color: FINGER_COLORS[finger],
                    speed: Math.random() * 0.5 + 0.5,
                    popped: false
                }]);
                setNextBalloonId(id => id + 1);
            }
        }, 1500);

        return () => clearInterval(spawner);
    }, [isPlaying, balloons.length, nextBalloonId]);

    // Game Loop (Animation & Physics)
    useEffect(() => {
        if (!isPlaying) return;

        const gameLoop = setInterval(() => {
            setBalloons(prev => prev
                .map(b => ({ ...b, y: b.y - b.speed }))
                .filter(b => b.y > -20 && !b.popped)
            );
        }, 50);

        return () => clearInterval(gameLoop);
    }, [isPlaying]);

    // Pop Detection
    useEffect(() => {
        if (!isPlaying) return;

        const activeFingers = Object.entries(fingers)
            .filter(([_, value]) => value > 80)
            .map(([f]) => f);

        if (activeFingers.length > 0) {
            setBalloons(prev => {
                let newScore = score;
                const newBalloons = prev.map(b => {
                    if (!b.popped && activeFingers.includes(b.finger)) {
                        newScore += 10;
                        return { ...b, popped: true }; // Mark as popped instead of removing immediately for anim? 
                        // For simplicity, we filter out popped balloons in the render or next loop
                        // But here we'll just filter them out next update.
                        // Actually, let's just remove them and update score
                    }
                    return b;
                });

                if (newScore !== score) setScore(newScore);

                return newBalloons.filter(b => !activeFingers.includes(b.finger));
            });
        }
    }, [fingers, isPlaying]); // Intentionally not including score in dependency to avoid stale closure loops if not careful, 
    // but using functional state update for score is safer.

    const startGame = () => {
        setIsPlaying(true);
        setScore(0);
        setTimeLeft(60);
        setBalloons([]);
    };

    return (
        <div className="p-8 max-w-5xl mx-auto h-full flex flex-col">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900">Balloon Pop</h1>
                    <p className="text-slate-500">Flex the matching finger to pop the balloon!</p>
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

            <div className="flex-1 bg-sky-50 rounded-3xl border border-sky-100 relative overflow-hidden shadow-inner">
                {!isPlaying && (
                    <div className="absolute inset-0 z-50 bg-white/80 backdrop-blur-sm flex items-center justify-center">
                        <div className="text-center bg-white p-12 rounded-3xl shadow-xl border border-slate-100 max-w-lg w-full">
                            {timeLeft === 0 ? (
                                <div className="mb-8">
                                    <Trophy className="w-20 h-20 text-yellow-400 mx-auto mb-4" />
                                    <h2 className="text-4xl font-bold text-slate-900 mb-2">Time's Up!</h2>
                                    <p className="text-xl text-slate-500">Final Score: {score}</p>
                                </div>
                            ) : (
                                <div className="mb-8">
                                    <div className="w-20 h-20 bg-sky-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                        <PartyPopper className="w-10 h-10 text-sky-500" />
                                    </div>
                                    <h2 className="text-2xl font-bold text-slate-900 mb-2">Pop The Balloons</h2>
                                    <p className="text-slate-500">Color matches the finger to flex. Be quick!</p>
                                    <div className="flex gap-2 justify-center mt-4">
                                        {Object.entries(FINGER_COLORS).map(([f, c]) => (
                                            <div key={f} className={`w-4 h-4 rounded-full ${c}`} title={f} />
                                        ))}
                                    </div>
                                </div>
                            )}

                            <button
                                onClick={startGame}
                                className="bg-sky-500 hover:bg-sky-600 text-white text-xl font-bold py-4 px-12 rounded-full shadow-lg hover:shadow-sky-500/25 transition-all transform hover:scale-105 active:scale-95"
                            >
                                {timeLeft === 0 ? 'Play Again' : 'Start Game'}
                            </button>
                        </div>
                    </div>
                )}

                {balloons.map(balloon => (
                    <div
                        key={balloon.id}
                        className={cn(
                            "absolute w-16 h-20 rounded-[50%] flex items-center justify-center text-white font-bold shadow-lg transition-transform",
                            balloon.color
                        )}
                        style={{
                            left: `${balloon.x}%`,
                            top: `${balloon.y}%`,
                            borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%'
                        }}
                    >
                        <div className="absolute -bottom-4 w-1 h-8 bg-slate-300/50" />
                        <span className="capitalize text-xs drop-shadow-md">{balloon.finger}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}
