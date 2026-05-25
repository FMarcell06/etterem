import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import { Home } from './components/Home'
import { Foods } from './components/Foods'

export default function App() {

  return (
    <BrowserRouter>
    <Routes>
    <Route path='/' element={ <Home/> } />
        <Route path='/foodsbycategory/:categId' element={ <Foods /> } />
        <Route path='/foodsbysearch/:searchedWord' element={ <Foods /> } />
    </Routes>
    </BrowserRouter>
  )
}
