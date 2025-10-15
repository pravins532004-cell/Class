import './App.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Home from './Home';
import Contact from './Contact';
import Projects from './Projects';
import About from './About';
import Login from './Login';
import UseContext from './UseContext';

function App() {
  return (
      <BrowserRouter>
      <Routes>
        <Route path='home' element={<Home/>}></Route>
        <Route path='contact' element={<Contact/>}></Route>
        <Route path='project' element={<Projects/>}></Route>
        <Route path='about' element={<About/>}></Route>
        <Route path='/' element={<Login/>}></Route>
        <Route path='use' element={<UseContext/>}></Route>
      </Routes>
      </BrowserRouter>
    
  );
}

export default App;
