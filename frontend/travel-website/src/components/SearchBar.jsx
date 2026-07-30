export function Search({search,setSearch}){
    return(
        <div>
            <input className="bg-blue-500" type="text" placeholder="Search" value={search} onChange={(e)=>{
                setSearch(e.target.value)
            }} />
        </div>
    )
}