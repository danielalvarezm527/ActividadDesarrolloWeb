import './App.css';
import send from './scripts/send-btn';
import Mensaje from "./components/mensaje";

function App() {
  return (
    <div className="App">

      <div id='historial'>
        <Mensaje texto="Hola, ¿cómo estás?" lado="lado-izquierdo" />
      </div>
      

      <input id='mensaje-input' type="text" placeholder="Escribe un mensaje..." className='input-text'/>
      <button onClick={send} className='button-input'>Enviar</button>
    </div>
  );
}

export default App;

