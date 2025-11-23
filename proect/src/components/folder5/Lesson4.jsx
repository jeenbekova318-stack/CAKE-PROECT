import React from 'react'
import './Lesson4.css'
import photo7 from '../../assets/dym3.png'
import photo8 from '../../assets/woman4.png'
import photo9 from '../../assets/dym8.png'

function Lesson4() {
  return (
    <div class="header15">
        <div className="dym3"> <img src={photo7} alt="" /></div>
        <h1 className="minit"> Почитайте отзывы довольных клиентов</h1>
    <div class="otzyv-card">
        <div class="content">
            <div class="icon">“</div>

            <h2 class="title">
                «Результат дико порадовал, <br />
                друзья были в восторге»
            </h2>

            <p class="text3">
                Заказала капкейки, как подарок на новый год. Делать <br />
                заказ было легко и приятно,
                ну а результат дико <br />
                порадовал, друзья были в восторге. И оформление,<br />
                и на вкус капкейки были просто замечательные. <br />
                Обязательно буду заказывать ещё!
                Уже строю планы, <br />
                чтобы попробовать все начинки. Они восхитительны! <br />
                Даже кушать было жалко, такая красота!
            </p>

            <a class="href" href="#">Читать отзыв полностью →</a>
        </div>

        <div class="photo-block">
            <img src={photo8} alt="" className='testimonal'/>
            <div class="name">Ирина Ларионова</div>
            <div class="city">Санкт-Петербург</div>
        </div>
    </div>

    <div class="Card-btn">
        <button class="left">&#10094;</button>
        <button class="left">&#10095;</button>
    </div>
    <div className="dym3"> <img src={photo9} alt="" /></div>
</div>
  )
}

export default Lesson4