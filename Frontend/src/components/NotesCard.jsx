import { useNavigate} from "react-router";
import SingleNote from "../Pages/SingleNote";

function NotesCard({notes}) {
    const navi = useNavigate();
    
    function handleReadMore(id){
        navi(`/${id}`)
    }
    

    return <>
        <div className="flex flex-wrap gap-10 mt-10">
            {notes?.map((item) => (
                <div className="bg-gray-950 p-2.5 sm:p-4 rounded-lg w-100" key={item._id}>
                    <h1 className="text-xl text-white">{item.title}</h1>
                    <p className="text-gray-300">{item.content.slice(0,100)}....</p>
                    <button className="text-blue-600 underline" onClick={()=>handleReadMore(item._id)}>Read More</button>
                </div>

            ))}
        </div>
    </>
}

export default NotesCard;