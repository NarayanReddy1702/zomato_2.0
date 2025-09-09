import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Register from "./pages/auth/Register";
import Login from "./pages/auth/Login";
import Home from "./pages/general/Home";
import { Toaster } from "react-hot-toast";
import PartnerRegister from "./pages/auth/PartnerRegister";
import PartnerLogin from "./pages/auth/PartnerLogin";
import AddFood from "./pages/food/AddFood";
import Profile from "./pages/food/Profile";
import  { ProtectRouter,ProtectRouteForFoodPartner } from "./components/ProtectRouter";
import Save from "./pages/general/Save";


function App() {
  return (
    <>
       <Router>
        <Routes>
          <Route path="/" element={<ProtectRouter><Home/></ProtectRouter>}/>
          <Route path="/user/register" element={<Register/>} />
          <Route path="/user/login" element={<Login/>} />
          <Route path="/food-partner/register" element={<PartnerRegister/>} />
          <Route path="/food-partner/login" element={<PartnerLogin/>} />
          <Route path="/food-partner/create-fooditem" element={<ProtectRouteForFoodPartner><AddFood/></ProtectRouteForFoodPartner>} />
          <Route path="/profile/:id" element={<Profile/>}/>
          <Route path="/saved" element={<ProtectRouter><Save/></ProtectRouter>}/>

        </Routes>
       </Router>
       <Toaster  toastOptions={{
    success: {
      style: {
        background: 'green',
        color:"white"
      },
    },
    error: {
      style: {
        background: 'red',
        color:"white"
      },
    },
  }}/>
    </>
  )
}

export default App
