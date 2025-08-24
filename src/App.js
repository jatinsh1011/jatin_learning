import './App.css';
import Form from './Form'
import Getuser from './Getuser';
import Navbar from './Navbar'
import {BrowserRouter , Routes , Route} from 'react-router-dom'

function App() {
  return (
    <div className="App">
      <BrowserRouter>
      <Routes>
        <Route path='' Component={Navbar}/>
        <Route path='allUser' Component={Getuser}/>
        <Route path='submitUser' Component={Form}/>
      </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
