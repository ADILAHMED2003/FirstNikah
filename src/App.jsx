// import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Attachment from "./marriage";
import Marriagelogin from "./marriagelogin";
import Marriageregister from "./marriageregister";
import NikahForm from "./detailsform";
import Getprofile from "./getProfile";






export default function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Attachment />} />
          <Route path="/marriagelogin" element={<Marriagelogin />} />
          <Route path="/marriageregister" element={<Marriageregister />} />
          <Route path="/details" element={<NikahForm />} />
          <Route path="/getprofile" element={<Getprofile />} />


          
        </Routes>
      </BrowserRouter>
    </>

  );
}











