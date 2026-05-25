import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'
import { getCategories } from '../../utils'
import { MdHome } from "react-icons/md";
import { MdOutlineMail } from "react-icons/md";
import { IoSearchOutline } from "react-icons/io5";
import { useNavigate } from 'react-router-dom';

export const Home = () => {
  const [categories, setCategories] = useState([])
  const [searchedWord, setSearchedWord] = useState("")

  const navigate = useNavigate()


  const handleSubmit = (e) => {
    e.preventDefault()
    navigate("/foodsbysearch/"+searchedWord)
  }

  useEffect(()=>{
    getCategories(setCategories)
  },[])

  console.log(categories);
  

  return (
    <div className='container'>
      <div className="header">
        <MdHome size={24} style={{color:"lightgreen"}} onClick={()=>navigate("/")}/>
        <h1>Catering service</h1>
      </div>
      <form action="" className='form' onSubmit={handleSubmit}>
        <input type="text" placeholder='search...' value={searchedWord} onChange={(e)=>setSearchedWord(e.target.value)} />
        <button className='search'><IoSearchOutline size={18}/></button>
      </form>
      <div className="content">
        <p className='text'>Crafted couisine for every occasion!</p>
        <div className="cards">
          {categories&&categories.map((obj)=>(
           <div key={obj.id} className="card" onClick={()=>navigate("/foodsbycategory/"+obj.id)} >
            <img src={obj.photo} className='kep' alt="" />
            <h3 className='title'>{obj.name}</h3>
            <p className='descr'>{obj.descr}</p>
           </div> 
          ))}
        </div>
      </div>
      <div className="footer">
        <MdOutlineMail size={24}/>
        <p>catering@gmail.com</p>
      </div>
    </div>
  )
}
