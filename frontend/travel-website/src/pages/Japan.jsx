import japanImg from "../assets/japan-page-img.avif"
export default function Japan(){
    return(
       <>
                   <section className=" relative h-screen bg-cover bg-center bg-no-repeat" 
                   style={{
                       backgroundImage:`url(${japanImg})`
                   }}>
       
                       <div className="bg-black/30 inset-0 absolute"></div>
                               {/* container div */}
                       <div className=" relative  max-w-7xl  mx-auto top-12 rounded-2xl">
       
                           <div className=" pl-5 pr-4 flex justify-center pb-3  ">
                              <div className="font-extrabold text-8xl text-yellow-500/80 italic">
                            Japan
                              </div>
                           </div>
       
       
                           <div className="bg-black/20 absolute mt-20 ml-10 max-w-290 rounded-2xl ">
                               <div className="font-bold text-3xl text-center text-white/80">
                                Japan is a captivating destination where ancient traditions blend seamlessly with modern innovation. From the vibrant streets of Tokyo and the historic temples of Kyoto to the majestic beauty of Mount Fuji, Japan offers unforgettable experiences for every traveler. Discover breathtaking cherry blossoms, world-famous cuisine, peaceful gardens, and rich cultural heritage while enjoying one of the safest and most welcoming countries in the world. Whether you're seeking adventure, history, or relaxation, a trip to Japan promises memories that will last a lifetime.

                               </div>
                           </div>
       
                           <div className="bg-white/9 absolute mt-100 ml-80 rounded-2xl pb-5 pt-2">
       
                           <div className=" font-extrabold text-6xl text-center text-black">
                              Under:50000 <br />
                           covers in:7 days
                           </div>
                               
                           </div>
       
                       </div>
       
       
                   </section>
               </>
    )
}