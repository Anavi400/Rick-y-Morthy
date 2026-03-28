import React from 'react';
import type { Character } from '../models/character';

interface Props {
    character: Character;
    onClick: () => void;
}

const CharacterCard: React.FC<Props> = ({ character, onClick }) => {
    // Determine the status indicator color
    const getStatusColor = (status: string) => {
        if (status === 'Alive') return 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.8)]';
        if (status === 'Dead') return 'bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.8)]';
        return 'bg-gray-400';
    };

    return (
        <div 
            className="group flex flex-col rounded-2xl bg-[#3c3e44] shadow-lg hover:shadow-[0_0_25px_rgba(151,206,76,0.4)] hover:-translate-y-2 transition-all duration-300 cursor-pointer overflow-hidden border border-slate-700/50"
            onClick={onClick}
        >
            <div className="relative w-full h-72 overflow-hidden bg-slate-800">
                {character.image ? (
                    <img 
                        src={character.image} 
                        alt={character.name} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                        loading="lazy"
                    />
                ) : (
                    <div className="w-full h-full flex items-center justify-center bg-slate-700 animate-pulse">
                        <span className="text-slate-500 font-medium">No Image</span>
                    </div>
                )}
                <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
                    <span className="text-xs font-bold text-white uppercase tracking-wider">#{character.id.toString().padStart(3, '0')}</span>
                </div>
            </div>
            
            <div className="flex flex-col p-6 flex-1 relative">
                <h2 className="text-2xl font-black text-white hover:text-[#ff9800] transition-colors line-clamp-1 mb-2" title={character.name}>
                    {character.name}
                </h2>
                
                <div className="flex items-center gap-2 mb-6">
                    <span className={`w-2.5 h-2.5 rounded-full ${getStatusColor(character.status)}`}></span>
                    <span className="text-white font-medium capitalize flex-1 truncate">
                        {character.status} - {character.species}
                    </span>
                </div>

                <div className="grid grid-cols-2 gap-y-4 gap-x-2 mt-auto">
                    <div className="flex flex-col">
                        <span className="text-[#9e9e9e] text-[10px] font-bold uppercase tracking-widest mb-1">Gender</span>
                        <span className="text-slate-200 text-sm font-medium">{character.gender}</span>
                    </div>

                    {character.type && (
                        <div className="flex flex-col">
                            <span className="text-[#9e9e9e] text-[10px] font-bold uppercase tracking-widest mb-1">Type</span>
                            <span className="text-slate-200 text-sm font-medium truncate" title={character.type}>{character.type || 'Unknown'}</span>
                        </div>
                    )}

                    <div className="flex flex-col col-span-2">
                        <span className="text-[#9e9e9e] text-[10px] font-bold uppercase tracking-widest mb-1">Origin</span>
                        <span className="text-slate-200 text-sm font-medium hover:text-[#97ce4c] transition-colors truncate" title={character.origin.name}>
                            {character.origin.name}
                        </span>
                    </div>

                    <div className="flex flex-col col-span-2">
                        <span className="text-[#9e9e9e] text-[10px] font-bold uppercase tracking-widest mb-1">Last known location</span>
                        <span className="text-slate-200 text-sm font-medium hover:text-[#97ce4c] transition-colors truncate" title={character.location.name}>
                            {character.location.name}
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CharacterCard;
