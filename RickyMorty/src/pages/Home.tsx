import { useCharacter } from '../hooks/useCharacter'
import CharacterCard from '../components/charactercard'

const Home = () => {
    const { characters, loading, error } = useCharacter()

    if (loading) return (
        <div className="flex h-screen w-screen items-center justify-center bg-[#24282f]">
            <div className="text-3xl font-bold text-[#97ce4c] animate-pulse">Loading portal...</div>
        </div>
    )
    if (error) return (
        <div className="flex justify-center mt-10 text-red-500 font-medium">
            Error: {error.message}
        </div>
    )

    return (
        <div className="min-h-screen bg-[#24282f] py-16 px-4 sm:px-6 lg:px-8 font-['Inter',sans-serif]">
            <div className="max-w-7xl mx-auto">
                <header className="mb-16 text-center">
                    <h1 className="text-6xl sm:text-7xl font-['Creepster'] text-[#97ce4c] mb-2 drop-shadow-[0_0_15px_rgba(151,206,76,0.5)] tracking-widest uppercase">
                        Rick and Morty
                    </h1>
                    <p className="text-slate-300 text-xl font-medium tracking-wide">The Ultimate Character Encyclopedia</p>
                </header>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {characters.map((character) => (
                        <CharacterCard 
                            key={character.id} 
                            character={character}
                            onClick={() => console.log(`Clicked ${character.name}`)}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Home;