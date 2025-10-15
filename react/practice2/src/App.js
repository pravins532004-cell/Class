import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Counter from './Counter'
import Displayinfo from './Displayinfo'
import ThemeChange from './ThemeChange'
import Theme from './Theme'

const App = () => {
  return ( 
    <div>
      <BrowserRouter>
      <Routes>
        <Route path='count' element={<Counter/>}></Route>
        <Route path='display' element={<Displayinfo/>}></Route>
        <Route path='theme' element={<ThemeChange/>}></Route>
        <Route path='the' element={<Theme/>}></Route>

      </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
