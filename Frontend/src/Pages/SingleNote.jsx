import { useEffect } from "react";
import { useNavigate, useParams } from "react-router";
import axios from 'axios'
import { useState } from "react";

const API_URL = import.meta.env.VITE_API_URL;


function SingleNote() {
    const [note , setNote] = useState(null);
    const { id } = useParams();
    const navi = useNavigate();

   const handleEdit = (id) =>{
    navi(`/edit/${id}`);
}

    
    useEffect(() => {
     const handleSingleNotes = async ()=> {
        try{
            const res = await axios.get(`${API_URL}/${id}`);
            const getNote = res.data.data;
            setNote(getNote);
        }catch(err){
            throw err
        }
    }
        handleSingleNotes();
    }, []);

   async function handleDelete(id){
        const res = await axios.delete(`${API_URL}/${id}`)
        navi("/");
        }


    return <>
    <div className="text-white">
        {note?
        <div className="mt-10 ml-5">
            <h3 className="text-3xl mb-2">{note.title}</h3>
            <p className="text-lg ml-2">{note.content}</p>
        </div>
        : null
        }
    </div>
    <button onClick={()=>handleEdit(note._id)} className="text-white text-lg bg-blue-700 p-2 rounded-lg mt-5 ml-5 ">Edit</button>
    <button onClick={()=>handleDelete(note._id)} className="text-white text-lg bg-red-600 p-2 rounded-lg mt-5 ml-5 ">Delete</button>
    </>
}

export default SingleNote;