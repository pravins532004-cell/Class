import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css';
import Homepage2 from './hooks/Homepage2';
import Hompage1 from './hooks/Hompage1';
import Homepage3 from './hooks/Homepage3';
import Homepage4 from './hooks/Homepage4';
import Formexample from './Formexample';
import DisplayInfo from './DisplayInfo';
import Storage from './Storage';
import Inputexample from './Inputexample';
import UseApi from './UseApi';
import UseApiexample from './UseApiexample';
import DataTableexample from './DataTableexample';
import Fakeapi from './Fakeapi';
import FakeExampleapi from './FakeExampleapi';
import Useget from './hooks/Useget';
import Usecatagory from './hooks/Usecatagory';
import UsePost from './hooks/UsePost';
import Usepostexample from './hooks/Usepostexample';
import Usegetexample from './hooks/Usegetexample';
import UseDeleteexample from './hooks/UseDeleteexample';

function App() {
  return (
    <div>
  <BrowserRouter>
  <Routes>
    <Route path='/' element={<Hompage1 />}></Route>
    <Route path='/home2' element={<Homepage2 />}></Route>
    <Route path='/home3' element={<Homepage3 />}></Route>
     <Route path='/home4' element={<Homepage4 />}></Route>
     <Route path='forms' element={<Formexample/>}></Route>
     <Route path='display' element={<DisplayInfo/>}></Route>
     <Route path='storage' element={<Storage/>}></Route>
     <Route path='input' element={<Inputexample/>}></Route>
     <Route path='useeffect' element={<UseApi/>}></Route>
     <Route path='example' element={<UseApiexample/>}></Route> 
     <Route path='datatable' element={<DataTableexample/>}></Route>
     <Route path='fake' element={<Fakeapi/>}></Route>
     <Route path='fakeexample' element={<FakeExampleapi/>}></Route>
     <Route path='use' element={<Useget/>}></Route>
     <Route path='catagory' element={<Usecatagory/>}></Route>
      <Route path='post' element={<UsePost/>}></Route>
       <Route path='postexample' element={<Usepostexample/>}></Route>
        <Route path='getexample' element={<Usegetexample/>}></Route>
        <Route path='delete' element={<UseDeleteexample/>}></Route>
  </Routes>
  </BrowserRouter>
 
    </div>
  );
}

export default App;
