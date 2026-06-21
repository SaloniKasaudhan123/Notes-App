import { useState } from "react";
import axios from "axios"

function AddNotes({handleAddTask , title , content , setTitle , setContent}){

    return<>
    <div className=" flex flex-col items-start gap-4 mx-2">
        <input type="text" placeholder="Enter title" value={title} name="notesTitle" className="bg-gray-950 text-white p-2 sm:p-3 text-lg sm:text-xl rounded-lg w-full" onChange={(e)=>setTitle(e.target.value)}/>
        <textarea name="notesContent" id="content" value={content} placeholder="Enter content" className="bg-gray-950 text-white p-3 text-lg sm:text-xl rounded-lg resize-none w-full" onChange={(e)=>setContent(e.target.value)}></textarea>
        <button className="bg-blue-800 text-white p-2 md:p-3 text-xl rounded-lg w-30 sm:w-35 md:w-40 lg:w-45" onClick={handleAddTask}>Add notes</button>
    </div>
    </>
}

export default AddNotes;