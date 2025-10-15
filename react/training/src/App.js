import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
// import Commn from './components/props/Commn';
// import ParOn from './components/props/ParOn';
// import Counterr from './components/props/hooks/Counterr';
// import StateExample from './components/props/hooks/StateExample';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Counterr from './components/props/hooks/Counterr';
import Routing from './components/props/hooks/Routing';
import HomePage from './components/props/hooks/HomePage';
import NavigationPage from './components/props/hooks/NavigationPage';
import FormsExample from './components/FormsExample';
import DisplayInfo from './components/DisplayInfo';
import Storages from './components/props/hooks/Storages';
import USeEffectHook from './components/props/hooks/USeEffectHook';
import AddUseEffect from './components/props/hooks/AddUseEffect';
import UseEffectWithAPI from './components/props/hooks/UseEffectWithAPI';
import DataTableExample from './components/props/hooks/DataTableExample';
import ContextHook from './components/props/hooks/ContextHook';
import Category from './components/props/hooks/Category';

function App() {

//   let age=12
//   let isShow=true   
//   let number=[1,2,3,4,5,6,8,9]
//   let color=['red','orange','black','blue','green','yellow']

//   let frt={
//     id:1,
//     name:'apple',
//     price:120
//   }

//   const employees = [
//   {
//     id: 1,
//     name: "Alice Johnson",
//     position: "Software Engineer",
//     salary: 85000
//   },
//   {
//     id: 2,
//     name: "Bob Smith",
//     position: "Product Manager",
//     salary: 95000
//   },
//   {
//     id: 3,
//     name: "Charlie Nguyen",
//     position: "UX Designer",
//     salary: 72000
//   },
//   {
//     id: 4,
//     name: "Dana Lee",
//     position: "DevOps Engineer",
//     salary: 88000
//   },
//   {
//     id: 5,
//     name: "Ethan Patel",
//     position: "Data Analyst",
//     salary: 68000
//   }
// ];

  return (
<div className='div'>
      {/* <div className="App">
      <p>Good Afternoon {name}</p>
    <p>yur aget is {age}</p>       

    <p>{color}</p>

    <select>
      {
        number.map(inr=><option>{inr}</option>)
      }
    </select>

  {
    color.map(c=><button style={{backgroundColor:c, color:'white'}}>{c}</button>)
  }

    {
      isShow &&<p>This para is showng</p>
    }
{
 <div>
   <p>{frt.name}</p>
  <p>{frt.price}</p>
  </div>
}


{
  employees.map(obj=><div style={{border:'1px solid black',width:'200px',margin:'10px'}}> 
    <p>{obj.name}</p>
    <p>{obj.position}</p>
    <p>{obj.salary}</p>

  </div>)

}
    </div> */}

    {/* <Commn employees={employees} name={name}/> */}
    {/* <ParOn age={age}/> */}

    {/* <StateExample /> */}
  

{/* <Counterr /> */}

<BrowserRouter>
<Routes>
  <Route path='/counter' element={<Counterr />}></Route>
  <Route path='/routing' element={<Routing />}></Route>
  <Route path='/' element={<HomePage />}></Route>
  <Route path='/navigate' element={<NavigationPage />}></Route>
  <Route path='/forms' element={<FormsExample />}></Route>
  <Route path='/display' element={<DisplayInfo />}></Route>
   <Route path='/Storages' element={<Storages />}></Route>
   <Route path='/USeEffectHook' element={<USeEffectHook  />}></Route>
   <Route path='/AddUseEffect' element={<AddUseEffect  />}></Route>
    <Route path='/UseEffectWithAPI' element={<UseEffectWithAPI  />}></Route>
    <Route path='/datatable' element={<DataTableExample />}></Route>
    <Route path='/ContextHook' element={<ContextHook />}></Route>
    <Route path='/Category' element={<Category />}></Route>
</Routes>
</BrowserRouter>


</div>
  );
}

export default App;
