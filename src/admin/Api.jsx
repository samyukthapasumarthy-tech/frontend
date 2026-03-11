import axios from 'axios'
import React, {  useEffect, useState } from 'react'

export default function Api() {
    const [data,setData] = useState([])
    const [error,setError] = useState("")

    //asyn is used to return the promise object
    //await is used to wait for the promise

    const displayData=async ()=>{
        try {
           const response=await  axios.get("https://fakestoreapi.com/products")
           setData(response.data)
        } 
        catch (error) {
            setError(error.message)
        }
    }
    useEffect(() => {
        displayData()
    }, []);

  return (
    <div>
         <h2><u>Axios Demo</u></h2>
        {
            error? <b>{error}</b>:
            data.length == 0?
            <b>Loading...</b>:
            <table border={2}>
               <tr>
                <th>ID</th>
                <th>Title</th>
                <th>Price</th>
                <th>Description</th>
                 <th>Category</th>
                  <th>Image</th>
                   <th>Rate</th>
                    <th>Count</th>
               </tr>
               {
                 data.map((product,index)=>(
                    <tr key={index}>
                        <td>{product.id}</td>
                        <td>{product.title}</td>
                        <td>{product.price}</td>
                        <td>{product.description}</td>
                        <td>{product.category}</td>
                        <td>
                            <img src={product.image} width="30%" height="30%" />
                        </td>
                        <td>{product.rating.rate}</td>
                        <td>{product.rating.count}</td>
                        
                    </tr>
                ))
               }
            </table>
        }
    </div>
  )
}
