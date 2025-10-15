
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css';
import Formexample from './Formexample';
import Display from './Display';

function App() {
  return (
    <div>
      <BrowserRouter>
      <Routes>
        <Route path='forms' element={<Formexample/>}></Route>
        <Route path='display' element={<Display/>}></Route>
      </Routes>
      </BrowserRouter>
      
    </div>
  );
}

export default App;
