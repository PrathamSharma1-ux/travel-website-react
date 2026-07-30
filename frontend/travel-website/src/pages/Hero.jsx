import hero from "../assets/hero.avif"
import{Link, useNavigate}from "react-router-dom"

export default function Hero(){

    return(
        <>
       <section  className="relative h-screen bg-cover bg-center bg-no-repeat"
            style={{
        backgroundImage: `url(${hero})`,
      }}>
       
        {/* constrols the overlaoy of screen */}
        {/* inset-0 help to apllies the backgaound overlay to all over screen */}
        <div className=" bg-black/20 absolute inset-0"></div>  
        {/* controlls the angles */}
       
       {/* content*/}
       {/* CONTROLLS BOX */}
       <div className="absolute mt-40 ml-20 pb-10 ">
        {/* CONTROLLS THE MAIN CONTENT.... */}
        <div className="font-extrabold  text-white ">
            <h1 className="text-8xl italic">Next <span className="text-yellow-500 rounded-4xl pl-2">Horizon </span>Travel</h1>
            <h4 className="text-5xl pt-4 ">Your Journey <span className=" rounded-3xl  bg-black/70 pl-4 pr-4"> Beyond The Horizon</span> Begins Here</h4>
            <p className="  font-bold max-w-170 text-left pt-1 ml-10 mt-9 text-yellow-300 text-3xl bg-black/40">Experience world-class destinations, curated travel packages, and unforgettable adventures across the globe.</p>
            
            <div className="flex justify-between mt-20">
                {/* <button className="ml-80 bg-black pl-5 pr-7 rounded-2xl" ></button> */}
                {/* <Link to="/packages"><button className="ml-90 bg-white/30 text-black pl-5 pr-7 rounded-2xl pt-0.5 pb-1 hover:bg-black hover:text-emerald-400 cursor-pointer hover:text-lg">packages</button></Link> */}
                <button className="ml-90 bg-white/30 text-black pl-5 pr-7 rounded-2xl pt-0.5 pb-1 hover:bg-black hover:text-emerald-400 cursor-pointer hover:text-lg"><Link to="/packages">packages</Link></button>
                {/* <Link to="/about"><button className="mr-120 bg-black/90 pl-8 pr-7 rounded-2xl  pt-0.5 pb-1  hover:bg-black hover:text-emerald-400 cursor-pointer hover:text-lg">About</button></Link> */}
                 <button className="mr-120 bg-black/90 pl-8 pr-7 rounded-2xl  pt-0.5 pb-1  hover:bg-black hover:text-emerald-400 cursor-pointer hover:text-lg"><Link to="/about">About</Link></button>
            </div>
        </div>
         
       </div>
        
       </section>

       
       </>

    )
}