import React from 'react'
import './Lesson3.css'
import woman from '../../assets/woman.png'

function Lesson3() {
  return (
    <div>
      <div className="header7">
        <div className="section13">

          <button className="section14">Кто будет готовить?</button>

          <h1>
            Лично приготовлю <br />
            и всё красиво упакую <br />
            для вашего события
          </h1>

          <ul className="ul">
            <li>
              Проконсультирую по выбору капкейков <br />
              и придумaю нестандартную идею
            </li>
            <li>
              Приготовлю капкейки для вашего события, <br />
              которые обязательно всем понравятся
            </li>
            <li>
              Аккуратно и красиво всё упакую, если <br />
              вы хотите сделать приятный подарок
            </li>
          </ul>

          <button className="btn">Задать вопрос Юлии</button>
        </div>

        <div className="woman">
          <div className="section14"></div>

          <img className="foto" src={woman} alt="Юлия" />

          <div className="tik">Юлия Кондратьева</div>
          <div className="tik2">ваш кондитер</div>
        </div>

      </div>
    </div>
  )
}

export default Lesson3


































































// import React from 'react'
// import './Lesson3.css'



// function Lesson3() {
//   return (
//     <div>
//       <div className="header7">
//         <div class="section13">
//           <button class="section14">Кто будет готовить?</button>
//           <h1> Лично приготовлю <br />
//             и всё красиво упакую <br />
//             для вашего события</h1>
//           <ul class="ul">
//             <li>Проконсультирую по выбору капкейков <br />
//             и придумaю нестандартную идею</li>
//             <li>Приготовлю капкейки для вашего события, <br />
//             которые обязательно всем понравятся</li>
//             <li>Аккуратно и красиво всё упакую, если <br />
//             вы хотите сделать приятный подарок</li>
//           </ul>


//           <button class="btn">Задать вопрос Юлии</button>
//         </div>

//         <div class="woman">
//           <div class="section14"></div>
//           <img class="foto" src={woman} alt="Юлия" />
//           <div class="tik">
//             Юлия Кондратьева
//           </div>
//           <div className="tik2">
//             ваш кондитер
//           </div>
//       </div>
//     </div>
// </div>
//   )
// }

// export default Lesson3