
import { useNavigate } from 'react-router-dom';
import { MousePointer2, Grab, PartyPopper, Shapes, ArrowRight } from 'lucide-react';
import { cn } from '../lib/utils';

const games = [
    {
        id: 'tapping',
        title: 'Finger Tapping',
        description: 'Improve coordination by tapping highlighted fingers.',
        icon: MousePointer2,
        color: 'bg-blue-500',
        difficulty: 'Easy'
    },
    {
        id: 'grab',
        title: 'Grasp & Release',
        description: 'Rhythmic opening and closing of the hand.',
        icon: Grab,
        color: 'bg-indigo-500',
        difficulty: 'Medium'
    },
    {
        id: 'balloon',
        title: 'Balloon Pop',
        description: 'Quick finger flexion to pop floating balloons.',
        icon: PartyPopper,
        color: 'bg-pink-500',
        difficulty: 'Hard'
    },
    {
        id: 'shapes',
        title: 'Shape Match',
        description: 'Control grip strength to match shapes.',
        icon: Shapes,
        color: 'bg-emerald-500',
        difficulty: 'Medium'
    }
];

export function Games() {
    const navigate = useNavigate();

    return (
        <div className="p-8 max-w-7xl mx-auto">
            <header className="mb-8">
                <h1 className="text-3xl font-bold text-slate-900">Rehabilitation Games</h1>
                <p className="text-slate-500">Interactive exercises to improve hand function</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {games.map((game) => (
                    <div
                        key={game.id}
                        onClick={() => navigate(`/games/${game.id}`)}
                        className="group relative bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-md hover:border-indigo-100 transition-all cursor-pointer overflow-hidden"
                    >
                        <div className={cn("absolute top-0 right-0 w-24 h-24 -mr-8 -mt-8 rounded-full opacity-10 group-hover:scale-150 transition-transform duration-500", game.color)} />

                        <div className="relative z-10">
                            <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center mb-4 text-white shadow-lg", game.color)}>
                                <game.icon className="w-6 h-6" />
                            </div>

                            <h3 className="text-xl font-bold text-slate-900 mb-2">{game.title}</h3>
                            <p className="text-slate-500 mb-4 h-12">{game.description}</p>

                            <div className="flex items-center justify-between mt-4">
                                <span className={cn("text-xs font-semibold px-2 py-1 rounded bg-slate-100 text-slate-600")}>
                                    {game.difficulty}
                                </span>
                                <div className="flex items-center text-indigo-500 font-medium group-hover:translate-x-1 transition-transform">
                                    Play <ArrowRight className="w-4 h-4 ml-1" />
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
