
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Displayinfo from './Displayinfo';
import Alertexample from './Alertexample';


function App() {
  return (
    <div>
    <BrowserRouter>
    <Routes>
      {/* <Route  path='forms'element={<Formexample/>}></Route>
     <Route path='display' element={<Displayinfo/>}></Route>  */}
     <Route path='alert' element={<Alertexample/>}></Route>
     <Route path='display' element={<Displayinfo/>}></Route>

    </Routes>
    </BrowserRouter>
      
    </div>
  );
}

export default App;
