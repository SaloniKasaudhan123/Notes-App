import { useState, useEffect } from "react";
import axios from "axios";
import AddNotes from "../components/AddNotes";
import NotesCard from "../components/NotesCard";
import {  toast } from 'react-toastify';


const API_URL = import.meta.env.VITE_API_URL;

function Home() {
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [notes, setNotes] = useState();

    let getNotes = async () => {
        try {
            let res = await axios.get(`${API_URL}`);
            const getNote = res.data.data;
            setNotes(getNote);
        } catch (err) {
            toast.error("Failed to fetch notes");
            return [];
        }
    }

    useEffect(() => {
        getNotes();
    }, [])
    
    function handleAddTask() {
        let addNotes = async () => {
            try {
                await axios.post(`${API_URL}`, {
                    title,
                    content
                });
                
            } catch (err) {
                toast.error(err.message)
            }
        }
        addNotes();
        setTitle("");
        setContent("");
        getNotes();
    }


    return <>
        <div className="mx-8 md:mx-16 lg:mx-22">
            <h1 className="text-white text-5xl sm:text-6xl my-8 sm:my-12">Notes</h1>
            <AddNotes handleAddTask={handleAddTask} title={title} content={content} setTitle={setTitle} setContent={setContent}/>
            <hr className="mt-5 text-gray-200" />
            <NotesCard notes={notes} />


        </div>
    </>
}

export default Home;