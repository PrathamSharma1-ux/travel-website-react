import finlandImg from "../assets/finland-page-img.avif"
export default function Finland(){
    return(
       <>
                   <section className=" relative h-screen bg-cover bg-center bg-no-repeat" 
                   style={{
                       backgroundImage:`url(${finlandImg})`
                   }}>
       
                       <div className="bg-black/30 inset-0 absolute"></div>
                               {/* container div */}
                       <div className=" relative  max-w-7xl  mx-auto top-12 rounded-2xl">
       
                           <div className=" pl-5 pr-4 flex justify-center pb-3  ">
                              <div className="font-extrabold text-8xl text-yellow-500/90 italic">
                            Finland
                              </div>
                           </div>
       
       
                           <div className="bg-black/20 absolute mt-10 ml-10 max-w-290 rounded-2xl ">
                               <div className="font-bold text-3xl text-center text-white/80">
                                Finland is a breathtaking Nordic destination renowned for its pristine forests, crystal-clear lakes, and spectacular natural beauty. Experience the magic of the Northern Lights in Lapland, meet Santa Claus in Rovaniemi, and explore vibrant cities like Helsinki, where modern design meets rich cultural heritage. From relaxing in traditional Finnish saunas to enjoying thrilling winter activities such as husky safaris and snowmobiling, Finland offers unforgettable adventures in every season. Whether you're seeking peaceful nature, unique Arctic experiences, or cultural exploration, Finland promises a truly memorable journey.

                               </div>
                           </div>
       
                           <div className="bg-black/10 absolute mt-100 ml-80 rounded-2xl pb-5 pt-2">
       
                           <div className=" font-extrabold text-6xl text-center text-white">
                              Under:90000 <br />
                           covers in : 6 days
                           </div>
                               
                           </div>
       
                       </div>
       
       
                   </section>
               </>
    )
}