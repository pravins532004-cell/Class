
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css';
import Useeffect from './Useeffect';

function App() {
  return (
    <div>
<BrowserRouter>
<Routes>
  <Route path='use' element={<Useeffect/>}></Route>
</Routes>
</BrowserRouter>
    </div>
  );
}

export default App;
