import React from 'react'
import Navbar from './Components/pages/Navbar'
import Banner from './Components/pages/Banner'
import Category from './Components/pages/Category'
import 'aos/dist/aos.css'; // import AOS CSS
import { Route, BrowserRouter as Router, Routes } from 'react-router-dom'
import Product1 from './Components/pages/Product1';
import Product2 from './Components/pages/Product2';
import Product3 from './Components/pages/Product3';
import Product4 from './Components/pages/Product4';
import Product5 from './Components/pages/Product5';
import Product1Detail from './Components/pages/Product1Detail';
import Product2Detail from './Components/pages/Product2Detail';
import Product3Detail from './Components/pages/Product3Detail';
import Product5Detail from './Components/pages/Product5Detail';
import Product4Detail from './Components/pages/Product4Detail';

const App = () => {
  return (
    <Router>
      <Navbar/>
      <Routes>
         <Route path='/' element={<div>
                <Banner/>
                <Category/>
              </div>}/>
        <Route path='/home' element={<div>
          <Banner/>
          <Category/>
        </div>}/>
        {/* All product in category */}
        <Route path='/Product1' element={<Product1/>}/>
        <Route path='/Product2' element={<Product2/>}/>
        <Route path='/Product3' element={<Product3/>}/>
        <Route path='/Product4' element={<Product4/>}/>
        <Route path='/Product5' element={<Product5/>}/>

        {/* Detail of Product */}
        <Route path='/Product1/:id' element={<Product1Detail/>} />
        <Route path='/Product2/:id' element={<Product2Detail/>} />
        <Route path='/Product3/:id' element={<Product3Detail/>} />
        <Route path='/Product4/:id' element={<Product4Detail/>} />
        <Route path='/Product5/:id' element={<Product5Detail/>} />
      </Routes>
    </Router>
    // <div>
    //   {/* <Navbar/> */}
    //   <Master/>
    // {/* //   <Banner/>
    // //   <Category/> */}
    //  </div>
  )
}

export default App