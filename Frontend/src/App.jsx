import {BrowserRouter, Routes,Route} from "react-router-dom"
import {Home} from "./pages/Home"
import {About} from "./pages/About"
import {Contact} from "./pages/Contact"
import {Service} from "./pages/Service"
import {Login} from "./pages/Login"
import {Signup} from "./pages/Signup"
import { Logout } from "./pages/Logout"
import { AdminLayout } from "./components/layouts/Admin-Layout"
import { AdminUsers } from "./pages/Admin-Users"
import { AdminContacts } from "./pages/Admin-Contacts"
import {EditUser} from "./pages/Admin-Update"
import { Navbar } from "./components/Navbar"
import  {Footer} from "./components/Footer";
import { Error } from "./pages/Error"
const App=()=>{
  return (
    
  <BrowserRouter>
    <Navbar/>
    <Routes>
      <Route path="/" element={<Home />}/>
      <Route path="/about" element={<About />}/>
      <Route path="/contact" element={<Contact />}/>
      <Route path="/service" element={<Service />}/>
     <Route path="/login" element={<Login />}/>
    <Route path="/signup" element={<Signup />}/>
     <Route path="/logout" element={<Logout />}/>
    <Route path="*" element={<Error />}/>
  <Route path="/admin" element={<AdminLayout />}>
    <Route path="users" element={<AdminUsers/>}/>
    <Route path="users/:id/edit" element={<EditUser />} />
    <Route path="contacts" element={<AdminContacts/>}/>
  <Route path="services" element={<Service/>}/> 
  </Route>
          
  </Routes>
  <Footer/>
</BrowserRouter>
  
  )
}

export default App;