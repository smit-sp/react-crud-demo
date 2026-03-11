import React, { useState } from "react";
import Heading from "./Heading";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const Add = () => {

const navigate = useNavigate()

const [inputvalues,setInputvalues]=useState({
productName:"",
description:"",
price:"",
quantity:""
})

const [image,setImage]=useState("")

const handleChange = (e) => {

setInputvalues({
...inputvalues,
[e.target.name]:e.target.value
})

}

const handleImage = (e) => {

const file = e.target.files[0]

if(file.size > 500000){
alert("Image too large")
return
}

const reader = new FileReader()

reader.onloadend = ()=>{
setImage(reader.result)
}

reader.readAsDataURL(file)

}

const handleSubmit = async (e) => {

e.preventDefault()

try {

const res = await axios.get("http://localhost:8080/users")

const newId = res.data.length + 1

const newProduct = {

id:newId,
productName: inputvalues.productName,
description: inputvalues.description,
price: inputvalues.price,
quantity: inputvalues.quantity,
image: image

}

await axios.post("http://localhost:8080/users", newProduct)

alert("Product Added Successfully")

navigate("/")

}catch(error){

console.log(error)

}

}

return (

<div className="container col-md-4 offset-md-4">

<form onSubmit={handleSubmit}>

<Heading text="Add Product"/>

<div className="mb-2">
<label>Product Name</label>
<input
type="text"
name="productName"
className="form-control"
value={inputvalues.productName}
onChange={handleChange}
/>
</div>

<div className="mb-2">
<label>Description</label>
<textarea
name="description"
className="form-control"
value={inputvalues.description}
onChange={handleChange}
/>
</div>

<div className="mb-2">
<label>Price</label>
<input
type="number"
name="price"
className="form-control"
value={inputvalues.price}
onChange={handleChange}
/>
</div>

<div className="mb-2">
<label>Quantity</label>
<input
type="number"
name="quantity"
className="form-control"
value={inputvalues.quantity}
onChange={handleChange}
/>
</div>

<div className="mb-2">
<label>Image</label>
<input type="file" onChange={handleImage}/>
<br/>
{image && <img src={image} width="80"/>}
</div>

<button className="btn btn-success">Save</button>

<Link to="/" className="btn btn-primary ms-2">
Back
</Link>

</form>

</div>

)
}

export default Add