import React,{useEffect,useState} from "react"
import axios from "axios"
import {useNavigate} from "react-router-dom"

const Home=()=>{

const navigate=useNavigate()

const [data,setData]=useState([])

const getData=()=>{
axios.get("http://localhost:8080/users")
.then(res=>setData(res.data))
}

useEffect(()=>{
getData()
},[])

const handleDelete=(id)=>{
axios.delete(`http://localhost:8080/users/${id}`)
.then(()=>getData())
}

return(

<div className="container mt-3">

<h2 className="text-center">React CRUD Application</h2>

<div className="text-end">
<button
className="btn btn-success"
onClick={()=>navigate("/add")}
>
Add +
</button>
</div>

<table className="table table-bordered mt-3">

<thead>

<tr>
<th>ID</th>
<th>Product Name</th>
<th>Image</th>
<th>Price</th>
<th>Quantity</th>
<th>Description</th>
<th>Action</th>
</tr>

</thead>

<tbody>

{data.map((item)=>(
<tr key={item.id}>

<td>{item.id}</td>
<td>{item.productName}</td>

<td>
<img src={item.image} width="50"/>
</td>

<td>{item.price}</td>
<td>{item.quantity}</td>
<td>{item.description}</td>

<td>

<button
className="btn btn-warning"
onClick={()=>navigate(`/update/${item.id}`)}
>
Edit
</button>

<button
className="btn btn-danger ms-2"
onClick={()=>handleDelete(item.id)}
>
Delete
</button>

<button
className="btn btn-primary ms-2"
onClick={()=>navigate(`/view/${item.id}`)}
>
View
</button>

</td>

</tr>
))}

</tbody>

</table>

</div>

)
}

export default Home