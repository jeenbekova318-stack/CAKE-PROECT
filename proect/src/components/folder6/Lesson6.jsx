import React from 'react'
import {keksi} from './Main2'
import './Lesson6.css'


function Lesson6() {
  return (
    <div>
        <div className="conteiner">
            <h1 className='keksis'> Сделали более 3.000 заказов за 2 года</h1>
        </div>
        <div className="Gallery">
            {keksi.map((ite) => (
                <div key={ite.id} className="keksi-csrd">
                    <img src={ite.img} alt="" />
                </div>
            )
        )}
        </div>
      
    </div>
  )
}

export default Lesson6

