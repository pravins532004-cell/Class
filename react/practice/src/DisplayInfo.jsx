
import { useLocation } from 'react-router-dom';

const DisplayInfo = () => {
    let location=useLocation()
    console.log(location);
    let info=location.state
  return (
    <div>
      {/* <h1>{info.userame}</h1>
      <h2>{info.email}</h2>
      <h3>{info.gen}</h3> */}           
      {/* <h1>{localStorage.getItem("user")}</h1>
      <h1>{sessionStorage.getItem("user")}</h1>
      <h1>{localStorage.getItem("mail")}</h1> */}
      <h1>{localStorage.getItem("count")}</h1>

       
    </div>
  );
}

export default DisplayInfo;
