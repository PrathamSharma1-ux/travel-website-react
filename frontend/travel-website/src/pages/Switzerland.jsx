import swizImg from "../assets/swizz-page-img.avif"
export default function Switzerland(){
    return(
        <>
            <section className=" relative h-screen bg-cover bg-center bg-no-repeat" 
            style={{
                backgroundImage:`url(${swizImg})`
            }}>

                <div className="bg-black/30 inset-0 absolute"></div>
                        {/* container div */}
                <div className="bg-red-700 relative  max-w-7xl  mx-auto top-12 rounded-2xl">

                    <div className=" pl-5 pr-4 flex justify-center pb-3  ">
                       <div className="font-extrabold text-8xl text-yellow-500/80 italic">
                      Switzerland
                       </div>
                    </div>


                    <div className="bg-black/20 absolute mt-10 ml-10 max-w-290 rounded-2xl ">
                        <div className="font-bold text-3xl text-center text-white/80">
                         Switzerland is a dream destination known for its breathtaking Alpine mountains, crystal-clear lakes, charming villages, and world-famous scenic train journeys. Whether you're exploring the picturesque town of Interlaken, riding the cable car to Jungfraujoch—known as the "Top of Europe"—or cruising across the beautiful Lake Lucerne, every moment feels like a postcard come to life. From thrilling adventure sports and hiking trails to peaceful countryside views and delicious Swiss chocolate, Switzerland offers the perfect blend of nature, luxury, and unforgettable experiences, making it an ideal destination for travelers seeking both relaxation and adventure.
                        </div>
                    </div>

                    <div className="bg-black/10 absolute mt-100 ml-80 rounded-2xl pb-5 pt-2">

                    <div className=" font-extrabold text-6xl text-center text-white">
                       Under:60000 <br />
                    covers in : 10 days
                    </div>
                        
                    </div>

                </div>


            </section>
        </>
    )
}