import germanyImg from "../assets/germany-page-img.avif"
export default function Germany(){
    return(
        <>
                          <section className=" relative h-screen bg-cover bg-center bg-no-repeat" 
                          style={{
                              backgroundImage:`url(${germanyImg})`
                          }}>
              
                              <div className="bg-black/30 inset-0 absolute"></div>
                                      {/* container div */}
                              <div className=" relative  max-w-7xl  mx-auto top-12 rounded-2xl">
              
                                  <div className=" pl-5 pr-4 flex justify-center pb-3  ">
                                     <div className="font-extrabold text-8xl text-yellow-500/90 italic">
                                   Germany
                                     </div>
                                  </div>
              
              
                                  <div className="bg-black/10 absolute mt-10 ml-10 max-w-290 rounded-2xl ">
                                      <div className="font-bold text-3xl text-center text-white/90">
                                       Germany is a fascinating destination that combines rich history, stunning architecture, and vibrant modern culture. From the iconic Brandenburg Gate in Berlin and the fairy-tale Neuschwanstein Castle to the scenic Black Forest and the picturesque Bavarian Alps, Germany offers unforgettable experiences for every traveler. Discover world-class museums, charming medieval towns, lively festivals like Oktoberfest, and delicious traditional cuisine. Whether you're exploring historic landmarks, enjoying breathtaking landscapes, or experiencing German culture, a trip to Germany promises an adventure filled with history, beauty, and lasting memories.

       
                                      </div>
                                  </div>
              
                                  <div className="bg-black/10 absolute mt-100 ml-80 rounded-2xl pb-5 pt-2">
              
                                  <div className=" font-extrabold text-6xl text-center text-white">
                                     Under:80000 <br />
                                  covers in :14 days
                                  </div>
                                      
                                  </div>
              
                              </div>
              
              
                          </section>
                      </>
    )
}