import { useState, useEffect } from "react";
import axios from "axios";
import type { Character } from "../models/character";

export const useCharacter = () => {
    const [characters, setCharacters] = useState<Character[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<Error | null>(null);

    useEffect(() => {
        const getCharacters = async () => {
            const offset = 0;
            const limit = 20;
            try {
                const response = await axios.get(`${import.meta.env.VITE_RICK_AND_MORTY_API}/character?offset=${offset}&limit=${limit}`);
                const basicCharacters = response.data.results;

                const detailedCharacters: Character[] = await Promise.all(
                    basicCharacters.map(async (p: { name: string; url: string }) => {
                        const res = await axios.get(p.url);
                        const data = res.data;
                        return {
                            id: data.id,
                            name: data.name,
                            status: data.status,
                            species: data.species,
                            type: data.type,
                            gender: data.gender,
                            origin: data.origin,
                            location: data.location,
                            image: data.image,
                            url: data.url,
                            created: data.created,
                        };
                    })
                );
                setCharacters(detailedCharacters);
            } catch (error) {
                setError(error as Error);
            } finally {
                setLoading(false);
            }
        };
        getCharacters();
    }, []);

    return { characters, loading, error };
};
