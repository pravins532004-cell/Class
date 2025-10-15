import { count } from "firebase/firestore/lite"


const Storage = () => {   
    function handleStorage(){

        localStorage.setItem("username","Praveen")
        sessionStorage.setItem("user","praveen")
        localStorage.setItem("mail","praveen@gmail.com")
        localStorage.setItem('count','0')
        
        
      

    }
  return (
    <div>
      <button onClick={handleStorage}>Click</button>
      <button onClick={()=>localStorage.clear()}>delete</button>
   
       <h1>Counter:{count}</h1>
       <button onClick={()=>localStorage.setItem(count-1)}>-</button>
       <button onClick={()=>localStorage.setItem(count+1)}>+</button>
    </div>
  );
}

export default Storage;
