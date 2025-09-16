import {Routes,Route} from 'react-router-dom'
import DiscountCalc from './pages/DiscountCalc'
import Pnf from './pages/Pnf'
import Header from './components/Header'
import Footer from './components/Footer'

function App() {
  
  return (
    <>
      <Header/>
      <div className="pt-20 pb-20">
        <Routes>
          <Route path='/' element={<DiscountCalc/>}/>
          <Route path='*' element={<Pnf/>}/>
        </Routes>
      </div>
      <Footer/>
    </>
  )
}

export default App
