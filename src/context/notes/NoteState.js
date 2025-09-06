import { useState } from "react";
import NoteContext from "./noteContext";

const NoteState = (props) => {
    const host = 'http://localhost:5000'
    const notesInitial = []

    const [notes, setNotes] = useState(notesInitial)

    // Get all Notes
    const getNotes = async () => {
        // Api Call
        const response = await fetch(`${host}/api/notes/fetchallnotes`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "auth-token": localStorage.getItem('token')
            }
        });
        const json = await response.json();
        setNotes(json)
    }


    // Add Notes
    const addNote = async (title, description, tag) => {
        // Api Call
        const response = await fetch(`${host}/api/notes/addnote`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "auth-token": localStorage.getItem('token')
            },
            body: JSON.stringify({ title, description, tag })
        });
        const note = await response.json();
        setNotes(notes.concat(note))
    }

    // Delete Note
    const deleteNote = async (id) => {
        // Api Call
        const response = await fetch(`${host}/api/notes/deletenote/${id}`, {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json",
                "auth-token": localStorage.getItem('token')
            },
        });
        const json = await response.json();
        console.log(json)
        const newNote = notes.filter((note) => { return note._id !== id })
        setNotes(newNote)
    }

    // Edit Note
    const editNote = async (id, title, description, tag) => {
        // Api Call
        const response = await fetch(`${host}/api/notes/update/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                "auth-token": localStorage.getItem('token')
            },
            body: JSON.stringify({title, description, tag})
        });
        const json = await response.json();
        console.log(json)

        // Edit Logic
        let newNotes = JSON.parse(JSON.stringify(notes))
        for (let i = 0; i <= newNotes.length; i++) {
            const element = newNotes[i];    
            if (element._id === id) {
                newNotes[i].title = title;
                newNotes[i].description = description;
                newNotes[i].tag = tag;
                break;
            }
        }
        setNotes(newNotes)
    }

    //     const s1 = {
    //         "name": "Hassan",
    //         "age": "20"
    //     }

    // const [state, setSate] = useState(s1);

    // const update = ()=>{
    //     setTimeout(()=>{
    //         setSate( {
    //     "name": "Khan",
    //     "age": "21"
    // })
    //     }, 2000)
    // }
    return (
        // <NoteContext.Provider value={{state, update}}>
        <NoteContext.Provider value={{ notes, setNotes, addNote, deleteNote, editNote, getNotes }}>
            {props.children}
        </NoteContext.Provider>
    )
}

export default NoteState;
