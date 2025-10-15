
import { useLocation } from 'react-router-dom';

const Display = () => {
    let location = useLocation()
    console.log(location);
    let info=location.state
  return (
    <div>
      <h1>{info.username}</h1>
      <h2>{info.mail}</h2>
      <h3>{info.Age}</h3>
      <h4>{info.gen}</h4>
    <h5>{info.coun}</h5>
    </div>
  )
}

export default Display
