import franceImg from "../assets/france-page-img.avif"
export default function France(){
    return(
         <>
                    <section className=" relative h-screen bg-cover bg-center bg-no-repeat" 
                    style={{
                        backgroundImage:`url(${franceImg})`
                    }}>
        
                        <div className="bg-black/30 inset-0 absolute"></div>
                                {/* container div */}
                        <div className=" relative  max-w-7xl  mx-auto top-12 rounded-2xl">
        
                            <div className=" pl-5 pr-4 flex justify-center pb-3  ">
                               <div className="font-extrabold text-8xl text-yellow-400/90 italic">
                             France
                               </div>
                            </div>
        
        
                            <div className="bg-black/20 absolute mt-10 ml-15 max-w-290 rounded-2xl ">
                                <div className="font-bold text-3xl text-center text-white/80">
                                 France is a timeless destination celebrated for its iconic landmarks, rich history, world-class cuisine, and breathtaking landscapes. From the romantic streets of Paris and the magnificent Eiffel Tower to the lavender fields of Provence and the glamorous French Riviera, every corner of France offers a unique experience. Explore historic castles, charming villages, renowned art museums, and exquisite local cuisine while immersing yourself in the country's vibrant culture. Whether you're seeking romance, adventure, or cultural discovery, France promises an unforgettable journey filled with elegance and unforgettable memories.

                                </div>
                            </div>
        
                            <div className="bg-black/10 absolute mt-100 ml-80 rounded-2xl pb-5 pt-2">
        
                            <div className=" font-extrabold text-6xl text-center text-white">
                               Under: 70000 <br />
                            covers in: 20 days
                            </div>
                                
                            </div>
        
                        </div>
        
        
                    </section>
                </>
    )
}