import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import Stateexample from './components/hooks/Stateexample';
// import Useexample from './components/hooks/Useexample';
import Example from './components/hooks/Example';
// import common from './components/common';
// import Parone from './components/Parone';




function App() {

  // let name='React'
  // let age=12
  // let number=[1,2,3,4,5,6]
  // let color=['red','orange','black','blue']

  // const employees = [
  // {
  //   id: 1,
  //   name: "Alice Johnson",
  //   position: "Software Engineer",
  //   salary: 85000
  // },
  // {
  //   id: 2,
  //   name: "Bob Smith",
  //   position: "Product Manager",
  //   salary: 95000
  // },
  // {
  //   id: 3,
  //   name: "Charlie Nguyen",
  //   position: "UX Designer",
  //   salary: 72000
  // },
  // {
  //   id: 4,
  //   name: "Dana Lee",
  //   position: "DevOps Engineer",
  //   salary: 88000
  // },
  // {
  //   id: 5,
  //   name: "Ethan Patel",
  //   position: "Data Analyst",
  //   salary: 68000
  // }
  //];
  return (
    <div className='frm'>

      {/* <p>React javascript{name}</p>
    
 {
 employees.map(obj=><div style={{border:'1px solid black',width:'200px',margin:'10px'}}> 
   <p>{obj.name}</p>
   <p>{obj.position}</p>
  <p>{obj.salary}</p> 

  </div>
  ) 
 }                     
    <common employees={employees} name={name}/>
     <Parone age={age}/>
     {
       employees.map(employees=><div style={{border:'1px solid black',width:'200px', height:'200px',margin:'10px'}}div/>)
      
  //  }   */}


      {/* <Commn employees={employees} name={name}/>
      <ParOn age={age}/> */}


      <Example/>
   {/* <Useexample/> */}
 <Stateexample/>
    </div>

  );
}
export default App;
