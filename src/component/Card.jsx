// import '../Expense Tracker.png'
import { useState } from 'react';
import Event from '../api';
function Card() {
  const [num, setNum] = useState(0);
  console.log(num);
  const [events, setEvents] = useState(Event);
  return (
  //   <div className="card">
  // {/* <img src={require('../Expense Tracker.png')} alt="Card Image" /> */}
  //     <h1>Card Title</h1>
  //     <p>Card content goes here.</p>  
  //   </div>
  <>
  <button onClick={() => setNum(num + 1)}>Increment</button>
  <button onClick={() => setNum(num - 1)}>Decrement</button>
  <p>{num}</p>
  {events.map((currElem) => (
    <div className="card" key={currElem.id}>
      <h2>{currElem.title}</h2>
      <p>Date: {currElem.date}</p>
      <p>Faculty: {currElem.Faculty}</p>
    </div>
  ))}
  </>

  )
}

export default Card
