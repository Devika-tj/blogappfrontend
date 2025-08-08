import React from 'react'
import Navbar from './components/Navbar'
import Home from './components/Home'
import AddBlog from './components/AddBlog'
import { Routes } from 'react-router-dom'
import { Route } from 'react-router-dom'
import Greetings from './components/Greetings'
import TableNew from './components/Table'


const App = () => {
  return (
    <div>
      <Navbar />
      <Routes>
       <Route path='/' element={<Home/>}></Route>
        <Route path='/add' element={<AddBlog/>}></Route>

      </Routes>
      <Greetings name='Anand' age='22' location='TVM' />
      <TableNew />
      

    </div>
  )
}

export default App