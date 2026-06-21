import { BrowserRouter , Routes , Route } from "react-router";
import Home from "./Pages/Home";
import SingleNote from "./Pages/SingleNote";
import EditNotes from "./Pages/EditNotes";

function App(){

    return<>
    <BrowserRouter>
    <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/:id" element={<SingleNote />} />
        <Route path="/edit/:id" element={<EditNotes />} />
    </Routes>
    </BrowserRouter>
    </>
}

export default App;