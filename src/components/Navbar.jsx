import React from "react";
import { useState } from "react";
import {Link} from 'react-router-dom';

export default function Navbar  (){
   const [open,setOpen]=useState(false);
   
   
   
   return(
      <nav className="bg-blue-600 text-white p-4">
        <div className="container mx-auto flex justify-between items-center">
            <h1 className="text-xl font-bold">My Site</h1>


            <ul className="hidden md:flex space-x-6">
               <li><Link to='/'>Home</Link></li> 
               <li><Link to='/about'>About</Link></li>
               <li><Link to='/services'>Services</Link></li>
               <li><Link to='/contact'>Contact</Link></li>
               


            </ul>

            <button className="md:hidden text-2xl  " onChangeCapture={()=>setOpen(!open)}>☰

            </button>
        </div>
        {
          open &&(
            <ul className=" md:hidden flex flex-col space-y-2 mt-3 bg-blue-500 p-3 rounded-lg">
               <li>
                  <Link to='/' onClick={()=> setOpen(false)}>Home</Link>
               </li>
               <li><Link to='/about' onClick={()=>setOpen(false)}>About</Link></li>
               <li><Link to='/services'onClick={()=>setOpen(false)}></Link></li>
               <li><Link to='/contact' onClick={()=>setOpen(false)}></Link></li>

            </ul>
          )
        }

      </nav>
   )
   
}

