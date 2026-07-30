import { Link } from "react-router-dom"
import packageImg from "../assets/packages-img.avif"
import japan from "../assets/japan-image.avif"
import japan2 from "../assets/japan-2-image.avif"
import swiz from "../assets/switzerland-image.avif"
import france from "../assets/france-img.avif"
import france2 from "../assets/france2-img.avif"
import finland from "../assets/finland-img.avif"
import germany from "../assets/germany-img.avif"




export default function Packages(){
    return(
        <>
        
        <section className="min-h-screen bg-cover bg-no-repeat relative bg-center "
        style={{
            backgroundImage:`url(${packageImg})`
        }}>
            {/* contorlls the overlay */}
            <div className="  bg-black/20 absolute inset-0"></div>
            {/* container div */}
            <div className=" relative max-w-7xl mx-auto top-10">
                {/* controlls the heading div for angles  */}
                <div className=" pl-5 pr-5 flex justify-center ">
                    {/* controlls the typograhy */}
                    <div className="font-extrabold text-7xl italic text-yellow-400 ">
                        OUR PACKAGES
                    </div>
                </div>
                    {/* cards conatiner and it controlls the overflow that all cards can scroll horizontally */}
                <div className=" max-w-7xl h-120 mt-25 overflow-x-auto hide-scrollbar">
                    {/* controls the gap and angles */}
                    <div className="  flex gap-6 w-max pb-9 ml-2 pl-6">
                        
                        {/* japan card-1 */}
                        <div className=" mt-9 w-80 h-96 bg-white/10  hover:bg-white rounded-xl transition-all duration-400 hover:scale-105">
                            <img src={japan2} alt="error" className="w-full h-52 object-cover" />

                            <div className="  rounded-xl">
                                
                                    <h2 className="text-2xl ml-5 font-extrabold ">
                                        Japan
                                    </h2>
                                  <p className="mt-3 ml-12 text-black">
                                    From Tokyo's dazzling skyline to Kyoto's historic temples, discover Japan's timeless charm and natural beauty.
                                </p>
                                {/* <button className="mt-1 ml-62 border-1 bg-black rounded-2xl text-white pl-2 pr-2 pb-1">explore</button> */}
                             {/* <Link to="/japan" className="bg-amber-400 max-w-30"></Link> */}
                             <button className=" ml-57 pl-3 pr-3 border-2 rounded-2xl pt-0.5 pb-0.5 hover:bg-black hover:text-white hover:text-lg"><Link to="/japan">explore</Link></button>

                            </div>
                            {/* <h1>hfjhb</h1> */}
                            {/* <Link to="/japan"><button className="mt-80 ml-62 pl-2 pr-3 border-2">japan</button></Link> */}
                           </div>
                           

                                {/* switerland card-2 */}
                        <div className=" mt-9 w-80 h-96 bg-white/10  hover:bg-white  rounded-xl transition-all duration-300 hover:scale-105">
                            
                             <img src={france2} alt="error" className="w-full h-52 " />

                            

                            <div className="  rounded-xl">
                                
                                    <h2 className="text-2xl ml-5 font-extrabold ">
                                        France
                                    </h2>
                                  <p className="mt-3 ml-12 text-black">
                                    From Tokyo's dazzling skyline to Kyoto's historic temples, discover Japan's timeless charm and natural beauty.
                                </p>
                                {/* <button className="mt-1 ml-62 border-1 bg-black rounded-2xl text-white pl-2 pr-2 pb-1">explore</button> */}
                             {/* <Link to="/japan" className="bg-amber-400 max-w-30"></Link> */}
                             <button className=" ml-57 pl-3 pr-3 border-2 rounded-2xl pt-0.5 pb-0.5 hover:bg-black hover:text-white hover:text-lg"><Link to="/france">explore</Link></button>

                            </div>
                             </div>


                        <div className="  mt-9 w-80 h-96 bg-white/10 hover:bg-white  rounded-xl transition-all duration-400 hover:scale-105">
                            <img src={swiz} alt="error" className="w-full h-52 " />

                            

                            <div className="  rounded-xl">
                                
                                    <h2 className="text-2xl ml-5 font-extrabold ">
                                        Switzerland
                                    </h2>
                                  <p className="mt-3 ml-12 text-black">
                                    From Tokyo's dazzling skyline to Kyoto's historic temples, discover Japan's timeless charm and natural beauty.
                                </p>
                                {/* <button className="mt-1 ml-62 border bg-black rounded-2xl text-white pl-2 pr-2 pb-1">explore</button> */}
                             {/* <Link to="/japan" className="bg-amber-400 max-w-30"></Link> */}
                             <button className=" ml-57 pl-3 pr-3 border-2 rounded-2xl pt-0.5 pb-0.5 hover:bg-black hover:text-white hover:text-lg "><Link to="/switzerland">explore</Link></button>

                            </div>
                         </div>



                        <div className="mt-9 w-80 h-96 bg-white/10   hover:bg-white rounded-xl transition-all duration-300 hover:scale-105">
                            {/* image */}
                            <img src={finland} alt="error" className="w-full h-52 " />
                            <div className="  rounded-xl">
                                
                                    <h2 className="text-2xl ml-5 font-extrabold ">
                                        Finland
                                    </h2>
                                  <p className="mt-3 ml-12 text-black">
                                    From Tokyo's dazzling skyline to Kyoto's historic temples, discover Japan's timeless charm and natural beauty.
                                </p>
                                {/* <button className="mt-1 ml-62 border-1 bg-black rounded-2xl text-white pl-2 pr-2 pb-1">explore</button> */}
                             {/* <Link to="/japan" className="bg-amber-400 max-w-30"></Link> */}
                             <button className=" ml-57 pl-3 pr-3 border-2 rounded-2xl pt-0.5 pb-0.5 hover:bg-black hover:text-white hover:text-lg "><Link to="/finland">explore</Link></button>

                            </div>
                        </div>

                        {/*  */}
                        <div className="mt-9 w-80 h-96 bg-white/10  hover:bg-white  rounded-xl transition-all duration-400 hover:scale-105">
                            {/* image */}
                            <img src={germany} alt="error" className="w-full h-52 " />
                            <div className="  rounded-xl">
                                
                                    <h2 className="text-2xl ml-5 font-extrabold ">
                                       Germany
                                    </h2>
                                  <p className="mt-3 ml-12 text-black">
                                    From Tokyo's dazzling skyline to Kyoto's historic temples, discover Japan's timeless charm and natural beauty.
                                </p>
                                {/* <button className="mt-1 ml-62 border-1 bg-black rounded-2xl text-white pl-2 pr-2 pb-1">explore</button> */}
                             {/* <Link to="/japan" className="bg-amber-400 max-w-30"></Link> */}
                             <button className=" ml-57 pl-3 pr-3 border-2 rounded-2xl pt-0.5 pb-0.5  hover:bg-black hover:text-white hover:text-lg "><Link to="/germany">explore</Link></button>

                            </div>
                        </div>



                    </div>
                </div>
            </div>
        </section>
        </>
    )
}