import React from 'react'
import './Lesson2.css'
import dym from '../../assets/back.2.png'
import ruka from '../../assets/ruka.png'
import dii from  '../../assets/back3.png' 

function Lesson2() {
  return (
    <div>
        <div className="container">
            <div className="back">
                <img src={dym} alt="" />
            </div>
            <div className="ruka">
                <img src={ruka} alt="" />
            </div>
       <div className="btn"> 
             <button>НЕ НАШЛИ ТО ЧТО НУЖНО?</button>
        </div>
        <div className="tema">
            <h1> Приготовим заказ <br /> любой сложности <br /> по фото или эскизу</h1>
         </div> 
            <div className="tema2">
                <p>Загрузите фотографию или эскиз капкейков <br />
                 и мы рассчитаем стоимость за 30 минут</p>
            </div>
            <div className="btn2">
                <button> Загрузить фотографию </button>
            </div>
            <div className="foto4">
                <img src={ dii}alt="" />
            </div>
        </div>
    </div>
  )
}

export default Lesson2