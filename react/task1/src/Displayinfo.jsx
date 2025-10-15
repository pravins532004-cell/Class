import { useLocation } from "react-router-dom";


const Displayinfo = () => {
    let location = useLocation()
        console.log(location);
        let info=location.state
        
         
  return (
    <div>
      <h1>{info.username}</h1>
      <h2>{info.email}</h2>
      <h3>{info.course}</h3>
      <h3>{info.placement?"need":"do nt need"}</h3>
      <h3>{info.country}</h3>
      <h3>{info.gender}</h3>
    </div>
  );
}

export default Displayinfo;

    

