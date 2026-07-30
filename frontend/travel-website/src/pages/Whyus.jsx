// import whyus from "../assets/whyus.avif"
import whyus from "../assets/whyus2.avif"

export default function Whyus(){


    // function that runs when we press the button to scroll to top
    function scrollToTop(){
        window.scrollTo({
            top:0,
            behavior:"smooth"
        })
    }
    return(
        <>
        <section className=" relative min-h-screen bg-no-repeat bg-center bg-cover "
        style={{
            backgroundImage:`url(${whyus})`
        }}>
        {/* overlay div */}
        <div className="absolute bg-black/10 inset-0"></div>
           
           {/* container for all details     */}
        <div className="relative max-w-7xl  mx-auto top-12 rounded-2xl ">
            {/* contorls the inner anahgels of title */}
            <div className=" pl-5 pr-4 flex justify-center pb-3 ">
                    {/* controlls the typograhy */}
                    <div className="font-extrabold text-9xl italic text-white ">
                       Why Us?
                    </div>
                </div>
                    {/* controlls the angles */}
                <div className=" absolute bg-white/2 mt-30 max-w-200">
                    {/* controls the typography.... */}
                    <div className="font-bold text-indigo-900 italic wrap-normal text-center text-xl">
                      At Next Horizon Travels, we believe that every journey should be more than just a trip—it should be an unforgettable experience. From handpicked destinations and carefully planned itineraries to exceptional customer service, we are committed to making every moment of your adventure seamless and memorable.

                        Whether you're dreaming of relaxing beaches, breathtaking mountains, vibrant cities, or cultural escapes, our travel experts design experiences that match your interests and budget. With transparent pricing, trusted partnerships, and 24/7 support, you can travel with complete confidence, knowing that every detail is taken care of.

                        Our passion for travel and dedication to customer satisfaction set us apart. We don't just help you reach your destination—we help you create memories that last a lifetime. Choose Next Horizon Travels and discover the world with comfort, confidence, and unforgettable experiences.

                    </div>
                </div>
                    {/* another conatiner for the buttons  */}
                <div className="absolute  mt-120 ml-230 flex justify-center gap-20 pl-8 pr-9 pt-2 pb-2">

                    <button className=" border bg-transparent text-black pl-4 pr-4 pt-0.5 pb-1 rounded-2xl hover:text-white hover:bg-black  transition-all delay-25 hover:scale-110 cursor-pointer" >book now</button>
                    <button className=" border bg-transparent text-black pl-2 pr-2 pt-0.5 pb-1 rounded-2xl hover:text-white hover:bg-black  transition-all delay-25 hover:scale-110 cursor-pointer" onClick={()=>{scrollToTop()}}>back to top</button>
                </div>
        </div>
        
        </section>
        </>
    )
}