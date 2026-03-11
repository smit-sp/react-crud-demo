import React,{useEffect,useState} from "react"
import axios from "axios"
import {useParams,Link} from "react-router-dom"

const View=()=>{

const {id}=useParams()

const [data,setData]=useState({})

useEffect(()=>{

axios.get(`http://localhost:8080/users/${id}`)
.then(res=>setData(res.data))

},[])

return(

<div className="container mt-5">

<h3>Product Details</h3>

<p>ID : {data.id}</p>
<p>Name : {data.productName}</p>
<p>Description : {data.description}</p>
<p>Price : {data.price}</p>
<p>Quantity : {data.quantity}</p>

<img src={data.image} width="120"/>

<br/>

<Link to="/" className="btn btn-primary mt-3">
Back
</Link>

</div>

)
}

export default View