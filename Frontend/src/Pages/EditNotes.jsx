import axios from "axios";
import { useState } from "react";
import { useNavigate, useParams } from "react-router";
import { toast , ToastContainer } from "react-toastify";

const API_URL = import.meta.env.VITE_API_URL;


function EditNotes() {
    const {id} = useParams();
    const [newTitle, setNewTitle] = useState("");
    const [newContent, setNewContent] = useState("");
    const navi = useNavigate();

    const handleEditNote = async ()=>{
        try{
            let res = await axios.put(`${API_URL}/edit/${id}`,{
                newTitle,
                newContent
            })
            toast.success(res.data.message)
            navi("/")
        }catch(err){
            toast.error("Failed to fetch notes")
        }
    }

    return <>
        <div className="mt-8 mx-10">
            <h1 className="text-white text-3xl mb-5">Edit Notes</h1>
            <input type="text" placeholder="Enter new title" value={newTitle} name="notesTitle" className="mb-5 bg-gray-950 text-white p-2 sm:p-3 text-lg sm:text-xl rounded-lg w-full" onChange={(e) => setNewTitle(e.target.value)} />
            <textarea name="notesContent" id="content" value={newContent} placeholder="Enter new content" className="mb-5 bg-gray-950 text-white p-3 text-lg sm:text-xl rounded-lg resize-none w-full" onChange={(e) => setNewContent(e.target.value)}></textarea>
            <button className="bg-blue-800 text-white p-2 md:p-3 text-xl rounded-lg w-30 sm:w-35 md:w-40 lg:w-45" onClick={()=>handleEditNote(id)}>Edit notes</button>
        </div>
        
    </>
}

export default EditNotes;