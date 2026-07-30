import { useState } from "react"
import packageData from "../data/PackageData"
import { Link } from "react-router-dom"
import budgetimg from "../assets/budget-img.avif"

export default function BudgetFilter({budget,setBudget,place,setPlace}){
    const[error,setError]=useState('')
    const[data,setData]=useState([])
    


    function filterPackages() {
        setData([])
    const filterData = packageData.filter((item) => {
        return item.budget <= Number(budget);  // fiktering on basis of budget
    });

    if (filterData.length === 0) {
        setError("No package found for this budget.");
        // setError("")
        setData([]);
        return;
    }
    if(budget===''){
        setError("buudget required!!")
        setData([])
        return
    }

    setError("");
    setData(filterData);
}
    
    function submitform(e){
        setError("")
        // setData("")
                e.preventDefault()
                if(budget===''){
            setError('budget required!!')
            // setBudget('')
            setData([])
            return
            }
            // on every submut form call the fikter pakcage sis also called 
           filterPackages()

    }

    
    return(
        <>
        <section className="bg-black/20 min-h-screen relative bg-center bg-cover bg-no-repeat"
        style={{
            backgroundImage:`url(${budgetimg})`
        }}>

            <div className="absolute bg-black/20 inset-0"></div>
                {/* contaniner-1 */}
        <div className="relative top-8 max-w-7xl max mx-auto pb-10 pt-2 ">
             
             <div className="flex justify-center text-white italic" >
                <div className="font-extrabold text-7xl">
                Search packages By Budget
            </div>
             </div>
            
        </div>
        {/* container */}
        {/* pink color conatiner */}
        <div className="relative max-w-7xl mx-auto top-6">
        
        <div className="flex">
 <form action="" onSubmit={submitform} className="">
            
             <input className="border border-white text-center mt-10 pl-50 pr-50 mb-10 ml-80 text-white rounded-2xl " type="text" placeholder="Enter your budget " value={budget} onChange={(e)=>{
                setBudget(e.target.value)
             }}/>

             <button className=" border-white border rounded-2xl pl-3 pr-3 text-center font-bold ml-10 text-white" type="submit" >Search</button>

                        {/* container */}
                    <div className="ml-4">
               
                </div>
                {/* yellow color container */}
            <div className="">
                 {error && <h1 className="  max-w-xl text-center mt-40 ml-85 font-extrabold text-3xl font-sans text-white">{error}</h1>}
            </div>
            </form>
        </div>

{/* max-h-100 overflow-y-auto hide-scrollbar flex justify-between text-center */}

         {/* <div className=" ">{data.map((item)=>{
                    return(
                        <div key={item.id} className="bg-amber-500 text-xl">
                            <h1 className="font-bold">your Destination:{item.destination}</h1>
                            <h1>{item.budget}Rs</h1>
                            <h1>{item.duration} days</h1>
                            <button className="border bg-black text-white hover:bg-white hover:text-black"><Link to={`/${item.destination}`}>explor more</Link></button>

                        </div>
                    )
                })}</div> */}

{/* 
                {data.map((item)=>{
                    return(
                        <div key={item.id} className="bg-amber-500 text-xl">
                            <h1 className="font-bold">your Destination:{item.destination}</h1>
                            <h1>{item.budget}Rs</h1>
                            <h1>{item.duration} days</h1>
                            <button className="border bg-black text-white hover:bg-white hover:text-black"><Link to={`/${item.destination}`}>explor more</Link></button>

                        </div>
                    )
                })} */}
                
                <div className=" max-w-7xl h-120 overflow-x-auto hide-scrollbar">
                    <div className="  flex pl-80 ">
                        {/* package div */}
                        {/* red color for cards */}
                          <div className=" ml-20">
                            {data.map((item)=>{
                                return(
                                    // yellow conatiner for cards
                                   <div key={item.id} className=" text-xl text-center mt-5 text-white">
                              <img
                                src={item.img}
                                alt={item.destination}
                                className="w-full h-80 object-cover rounded-2xl"
                                />
                            <h1 className="font-bold text-3xl mt-5">Destination: {item.destination}</h1>
                            <h1 className="text-2xl font-stretch-150% mt-5">Under: {item.budget}</h1>
                            <h1 className="text-2xl font-sans  mt-5">Duration: {item.duration}days</h1>
                           
                            <button className=" rounded-2xl text-center pl-4 pr-4 pt-1 pb-1 border bg-black text-white hover:bg-white hover:text-black mb-12 mt-12"><Link to={`/${item.destination}`}>explor more</Link></button>

                        </div>
                                )
                            })}
                            
                            </div> 
                    </div>
                </div>
        
        </div>
        
            
        </section>
               
        </>
    )
}