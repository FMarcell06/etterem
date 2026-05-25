import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'
import { MdHome } from "react-icons/md";
import { MdOutlineMail } from "react-icons/md";
import { useNavigate, useParams } from 'react-router-dom';
import { getFoodsByCateg, getFoodsBySearch } from '../../utils';

export const Foods = () => {

  const {categId,searchedWord} = useParams()
  const [foods, setFoods] = useState([])

  const navigate = useNavigate()
  if(categId){
    console.log("asd");
    useEffect(()=>{
      getFoodsByCateg(setFoods,categId)
    },[])
    
  }else{
    console.log("cigany");
    useEffect(()=>{
      getFoodsBySearch(setFoods,searchedWord)
    },[])
  }

  console.log(foods);
  

  return (
    <div className='container'>
      <div className="header">
        <MdHome size={24} style={{color:"lightgreen"}} onClick={()=>navigate("/")}/>
        {categId&&categId? 
        
        <h1>Our: <span style={{color:"lightgreen"}}>{foods[0]?.name}</span></h1>
          :

        <h1>Searched results for: {searchedWord}</h1>
      }
      </div>
      <div className="foods">
        {foods&&foods.map((obj)=>(
          <div className="food">
            <img src={obj.photo} className='foodKep' alt="" />
            <h3 className='title'>{obj.title}</h3>
            <p className='descr'>Price: {obj.price}</p>
          </div>
        ))}
      </div>
      <div className="footer">
        <MdOutlineMail size={24}/>
        <p>catering@gmail.com</p>
      </div>
    </div>
  )
}

