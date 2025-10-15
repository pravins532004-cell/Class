
import './App.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Homepage1 from './Hooks/Homepage1';
import Homepage2 from './Hooks/Homepage2';
import Homepage3 from './Hooks/Homepage3';
import Homepage4 from './Hooks/Homepage4';
import Navigation from './Hooks/Navigation';


function App() {
  return (
    <div>
    <BrowserRouter>
 
    <Routes>
      <Route path='/' element={<Homepage1/>} ></Route>
      <Route path='/homepage2' element={<Homepage2/>} ></Route>
      <Route path='/homepage' element={<Homepage3/>} ></Route>
      <Route path='/homepage1' element={<Homepage4/>} ></Route>
      <Route path='/nav' element={<Navigation />}></Route>
   
     

      
      
      
      

    </Routes>
    </BrowserRouter>
    

    </div>
  );
}

export default App;
