
import './App.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Formexample from './Formexample';
import Displayinfo from './Displayinfo';
import Alertform from './Alertform';
import Submission from './Submission';
import Formtask from './Formtask';


function App() {
  return (
    <div>
      <BrowserRouter>
      <Routes>
        <Route path='forms' element={<Formexample/>}></Route>
        <Route path='/display' element={<Displayinfo/>}></Route>
        <Route path='alert' element={<Alertform/>}></Route>
         <Route path='sub' element={<Submission/>}></Route>
         <Route path='task' element={<Formtask/>}></Route>
      
        
      </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
