import { useState, useEffect} from "react";
import { Character } from "../model/character";
import { deleteCharacter, updateCharacter } from "../api/adminApi";
import { getCharacters } from "../api/characterAPI";
import { CharacterSelect } from "./CharacterSelect";



export function EditCharacterForm(){

    const [characters, setCharacters] = useState<Character[]>([]);
    const [editId, setEditID] = useState<number | null>(null);
    const [name, setName] = useState("");
    const [age, setAge] = useState("");
    const [gender, setGender] = useState("");
    const [description, setDescription] = useState("");
    const [message, setMessage] = useState<string | null>(null);

    //error const
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);

    function loadCharacters(){
       getCharacters()
            .then(characters => {
            characters.sort((first, second) => first.name.localeCompare(second.name));
            setCharacters(characters);//fetches the information and then saves the result into a state
            })
            .catch(() => setError("Looks like the kids have run off with the page! Try again later!" ))
            .finally(() => setLoading(false));
    }
    
    //useEffect says "run this code after the page loads."
    //this is a built in React function
    useEffect(() =>{
        loadCharacters();
    }, []);


    function handlePick(characterId: number | null) {
    //nothing is picked so we clear the inputs from the form
    if (characterId === null) {
        setEditID(null);
        setName("");
        setAge("");
        setGender("");
        setDescription("");

        return;
    }

    //find that character inside of the list
    const character = characters.find(c => c.characterId === characterId);
    if (!character) return;

    //fill the inputs
    setEditID(character.characterId);
    setName(character.name);
    setAge(character.age?.toString() ?? "");
    setGender(character.gender ?? "");
    setDescription(character.description ?? "");
    }

    function handleEdit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    if (editId === null) return; // nothing picked yet

    //making sure the title is not empty
    if (name.trim() === "") {
        setMessage("Name is required.");
        return;
    }

    //making sure that the number can not be negative
    if ( age !== "" && Number(age) < 0) {
        setMessage("Episode can't be negative.");
        return;
    }

    updateCharacter(editId, name, age ? Number(age) : null, gender? String(gender) : null, description ? String(description) : null)
        .then(() => {
            setMessage("character updated!");
            loadCharacters();
        })
        .catch(() => setMessage("Could not update character."));
    }

    function handleDelete(){
        if (editId === null) return;
        if (!confirm("Delete this character?")) return;

        deleteCharacter(editId)
            .then(() => {
                setMessage("character deleted.");
                handlePick(null);
                loadCharacters();
            })
            .catch(() => setMessage("Could not delete character."));
    
    }

    return(
    <div>
        <h2>Edit A character</h2>
        {loading && <p>Loading...</p>}
        {error && <p>{error}</p>}
        
        <CharacterSelect characters={characters} onPick={handlePick} />

        <form onSubmit={handleEdit}>
            <label>
                Title
                <input value={name} onChange={e => setName(e.target.value)} />
            </label>

            <label>
                Age
                <input value={age} onChange={e => setAge(e.target.value)} />
            </label>

            <label>
                Gender
                <input value={gender} onChange={e => setGender(e.target.value)} />
            </label>

            <label>
                Description
                <input value={description} onChange={e => setDescription(e.target.value)}/>
            </label>

            <button type="submit">Save Changes</button>

            <button type="button" onClick={handleDelete}>Delete</button>
        </form>
            {message && <p>{message}</p>}
    </div>
    )

 

}