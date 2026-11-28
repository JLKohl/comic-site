import { Character } from "../model/character";

interface characterSelectProps {
    characters: Character [];
    onPick: (characterId: number | null) => void;
}

export function CharacterSelect({characters, onPick}: characterSelectProps){
    return(
        <select onChange={e => onPick(e.target.value ? Number(e.target.value) : null)}>
            <option value="">Pick a character</option>
            {characters.map(character =>(
                <option key={character.characterId} value={character.characterId}>{character.name}</option>
            ))}
        </select>
    );
}