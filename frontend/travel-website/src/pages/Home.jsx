import Hero from "./Hero";
import NavBar from "../components/Navbar";
import Packages from "./Packages";
import Whyus from "./Whyus";
import BudgetCompare from "../components/BudgetFilter";
import { useState } from "react";
import BudgetFilter from "../components/BudgetFilter";
import Footer from "./Footer";

export default function Home(){
  // state for buudget written inside the budgetfile.jsx
  const[budget,setBudget]=useState('')
const[place,setPlace]=useState('')
  return(
     <>
    <NavBar></NavBar>
     <Hero></Hero>
     <Packages></Packages>
     <BudgetFilter budget={budget} setBudget={setBudget} place={place} setPlace={setPlace}></BudgetFilter>
     <Whyus></Whyus>
     <Footer></Footer>
     
    </>
  ) 
}