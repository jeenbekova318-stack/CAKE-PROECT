import React from 'react'
import {allData} from './Data1'
import './less2.css'

function Main1() {
  return (
  <div className='header8'>
    <div className="section11">
      {allData.map((item) => {
        return (
          <div key={item.id} className="section10">
            <img src={item.img} alt={item.title} />
            <h2>{item.title}</h2>
            <p>{item.title2}</p>
            <strong>{item.prise} ₽/шт. </strong>
            <button>Заказать</button>
          </div>
        )
      })}
    </div>
    </div>
   
  
)  
}



export default Main1