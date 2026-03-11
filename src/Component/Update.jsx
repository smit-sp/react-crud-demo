import React,{useEffect,useState} from "react"
import axios from "axios"
import {useNavigate,useParams} from "react-router-dom"
import Heading from "./Heading"

const Update=()=>{

const {id}=useParams()
const navigate=useNavigate()

const [data,setData]=useState({
productName:"",
description:"",
price:"",
quantity:"",
image:""
})

useEffect(()=>{

axios.get(`http://localhost:8080/users/${id}`)
.then(res=>setData(res.data))

},[id])

const handleChange=(e)=>{
setData({...data,[e.target.name]:e.target.value})
}

const handleSubmit = async (e) => {
e.preventDefault()

try{

await axios.put(`http://localhost:8080/users/${id}`,data)

alert("Product Updated Successfully")

navigate("/")

}catch(error){

console.log(error)

}

}

return(

<div className="container col-md-4 offset-md-4">

<form onSubmit={handleSubmit}>

<Heading text="Update Product"/>

<input
name="productName"
className="form-control mb-2"
value={data.productName}
onChange={handleChange}
/>

<textarea
name="description"
className="form-control mb-2"
value={data.description}
onChange={handleChange}
/>

<input
name="price"
type="number"
className="form-control mb-2"
value={data.price}
onChange={handleChange}
/>

<input
name="quantity"
type="number"
className="form-control mb-2"
value={data.quantity}
onChange={handleChange}
/>

<button className="btn btn-primary">
Update
</button>

</form>

</div>

)
}

export default Update