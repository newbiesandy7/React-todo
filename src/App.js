import Card from './component/Card';
import './css/card.css';
function App() {
  return (
    <div>
     <h1>HELLO Nirmal</h1>
      <h2>Welcome to Boston</h2>
      <Card />
      <Appp>

      </Appp>

    </div>
  )
}
//or use this:
const Appp =() => {
  return (
    <div>
     <h1>HELLO Sandhya</h1>
     {/* //<h2>Welcome to Boston</h2> */}
    </div>
  )
}
export default App;