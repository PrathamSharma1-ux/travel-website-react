import{Link}from "react-router-dom"
export default function NavBar(){
    // link will not relode the page
    return(
        <nav className="flex justify-between items-center px-8 py-4 bg-linear-to-r from-black via-gray-700 to-black">

            <div className=" text-3xl text-yellow-200 font-bold hover:fill-cyan-500 drop-shadow-lg drop-shadow-cyan-500/50 "> <h1>Next Horizon Travels</h1></div>

            <div className="flex gap-6">
              <Link  to="/" className="hover:underline hover:text-amber-400">Home</Link>
              <Link to="/destinations" className="hover:underline hover:text-amber-400">Destinations</Link>
              <Link to="/packages" className="hover:underline hover:text-amber-400 ">Packages</Link>
              <Link to="/about" className="hover:underline hover:text-amber-400">About</Link>
              <Link to="/contact" className="hover:underline hover:text-amber-400">Contact</Link>
              
        </div>
         <div> 
            <button className="bg-black text-white rounded-2xl text-center text-sm  px-2 py-1 hover:bg-white hover:text-black cursor-pointer">
                Book Now
            </button>
            </div>
        </nav>
        
    )
}