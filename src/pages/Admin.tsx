import { useState } from "react";
import { GoogleLogin } from "@react-oauth/google";
import { createComic } from "../api/adminApi";
import { EditComicForm } from "../components/EditComicForm";
import { EditCharacterForm } from "../components/EditCharacterForm";
import { AddCharacter } from "../components/AddCharacterForm";


export function Admin (){
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [episode, setEpisode] = useState("");
    const [message, setMessage] = useState<string | null>(null);
    const [token, setToken] = useState<string | null>(sessionStorage.getItem("token"));

    
    function handleSubmit(e: React.SubmitEvent<HTMLFormElement>){
        e.preventDefault();//prevents page from reloading 

        if (title.trim() === "") {
            setMessage("Title is required.");
            return; //stop the code and don't save the empty title
        }

            //making sure that the number can not be negative
        if ( episode !== "" && Number(episode) < 0) {
            setMessage("Episode can't be negative.");
            return;
        }

        createComic(title, description ? String(description) : null, episode ? Number(episode) : null)
            .then(() => {
                setMessage("Comic successfully added.");
                setTitle("");
                setDescription("");
                setEpisode("");
            })
            .catch(() => setMessage("Could not add comic."));
        }

    return (
        <main>
            <h1>Admin Page</h1>

                {/* adding goggole authorization */}
                {!token ? (
                    <GoogleLogin 
                    onSuccess={ res => {
                        console.log(res.credential)
                        setToken(res.credential ?? null);
                        sessionStorage.setItem("token", res.credential ?? "");
                    }}
                    onError={() => setMessage("Sign in failed")}
                />
                ) : (<>

                    <h2>Add Comic</h2>
                    <form onSubmit={handleSubmit}>
                        <label>
                            Title
                            <input value={title} onChange={e => setTitle(e.target.value)} />
                        </label>

                        <label>
                            Description
                            <input value={description} onChange={e => setDescription(e.target.value)}/>
                        </label>

                        <label>
                            Episode
                            <input type="number" value={episode} onChange={e => setEpisode(e.target.value)}/>
                        </label>

                        <button type="submit">Add my Comic</button>
                    </form>

                    
                    <EditComicForm />
                    <AddCharacter />
                    <EditCharacterForm />
                

                    {message && <p>{message}</p>}

                
                </>)}
 


        </main>
    );

    

    
    
}