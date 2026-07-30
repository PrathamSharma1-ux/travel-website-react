import { useEffect, useState } from "react"
import { Search } from "./components/SearchBar"
import  NavBar  from "./components/Navbar"
import { BrowserRouter, Route, Routes } from "react-router-dom"
import About from "./pages/About"
import Hero from "./pages/Hero"
import Packages from "./pages/Packages"
import Home from "./pages/Home"
import Japan from "./pages/Japan"
import France from "./pages/France"
import Switzerland from "./pages/Switzerland.jsx"
import Finland from "./pages/Finland.jsx"
import Germany from "./pages/Germany.jsx"
import Loader from "./components/Loader.jsx"
// import { default as Lottie } from "lottie-react";

function App(){
  const[search,setSearch]=useState('')
  // for loader 
  const[loading,setLoading]=useState(true)
  // this will run when the app mounts on screen
  useEffect(()=>{
      const timer= setTimeout(() => {
        setLoading(false) // runs after 3 secs means it will became false after that
      }, 3000);
      // it will clear the timeout as it is in useEffect and se Effect clears something before mounts anything again that is written on top of it 
      return ()=>{clearTimeout(timer)}
  },[])


  // means if loading is true (which is true in its intial state) the run Loader means return loader 
  if(loading){
    return <Loader></Loader>
  }


  return(
    <div>
      {/* <Search search={search} setSearch={setSearch}></Search> */}
    
    {/* it matches the url with the linkto   */}
    <BrowserRouter>
     <Routes>
      {/* calling the main hmome section */}
      <Route path="/" element={<Home></Home>}></Route>
      {/* <Route path="/" element={<Hero></Hero>}></Route> */}
      <Route path="/about" element={<About></About>}></Route>
      <Route path="/packages" element={<Packages></Packages>}></Route>
      <Route path="/japan" element={<Japan></Japan>}></Route>
      <Route path="/france" element={<France></France>}></Route>
      <Route path="/switzerland" element={<Switzerland></Switzerland>}></Route>
      <Route path="/finland" element={<Finland></Finland>}></Route>
      <Route path="/germany" element={<Germany></Germany>}></Route>
     </Routes>
    {/* <Hero></Hero>  */}
    </BrowserRouter>
    
    </div>
  )
}
export default App