import React from "react"
import {Routes,Route} from "react-router-dom"

import Home from "./Component/Home"
import Add from "./Component/Add"
import Update from "./Component/Update"
import View from "./Component/View"

function App(){

return(

<Routes>

<Route path="/" element={<Home/>}/>
<Route path="/add" element={<Add/>}/>
<Route path="/update/:id" element={<Update/>}/>
<Route path="/view/:id" element={<View/>}/>

</Routes>

)

}

export default App