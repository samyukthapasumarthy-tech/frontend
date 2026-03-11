import React, { useState } from 'react'

export default function Registration() {
  const [formdata, setFormData] = useState({
    fullName:'',
    gender:'',
    email:'',
    username:'',
    contactno:''
  })
   const handleChange = (e)=>{
    const {name,value} = e.target;
    setFormData({
      ...formdata,
      [name]:value,
    })
   }
   const handleSubmit = (e)=>{
    e.preventDefault();

    const existingRegistrations = JSON.parse(localStorage.getItem('customerRegistrations')) || [];
    const newregistration={
      ...formdata,
      id:Math.floor(Math.random()*900000) + 100000,
      registeredAt: new Date().toLocaleString(),


    }


    existingRegistrations.push(newregistration);

    localStorage.setItem('customerRegistrations', JSON.stringify(existingRegistrations));

    console.log('Registration saved:', newregistration);
    alert('Registration completed successfully and saved');

    setFormData({
      fullName:'',
      gender:'',
      email:'',
      password:'',
      username:'',
      contactno:''
    });

   };
    


  return (
    <div>
      <h1>Registration</h1>

      <form onSubmit={handleSubmit}>
        <label>Full Name</label>
        <input type="text" id="fullName" name="fullName" value={formdata.fullName} 
        onChange={handleChange} required plcaeholder="Enter your full name"     />

<br/><br/>
        <label>Gender</label>
        <select id="gender"
        name="gender"
        value={formdata.gender}
        onChange={handleChange}
        required
        >
          <option>Select gender</option>
          <option>Male</option>
          <option>Female</option>
          <option>Others</option>
        </select>
<br/><br/>
        <label>Email</label>
        <input type="email" id="email" name="email"
        value={formdata.email}
        onChange={handleChange}
        required
        placeholder="Enter your email" />
<br/><br/>

        <label>Password</label>
        <input type="password" id="password"
        name="password"
        value={formdata.password}
        required
        placeholder="Enter your password" />
<br/><br/>
        <label>Username</label>
       <input
              type="text"
              id="username"
              name="username"
              value={formdata.username}
              onChange={handleChange}
              required
              placeholder="Enter your username"
            />
<br/><br/>
            <label>Contact No.</label>
            <input
              type="tel"
              id="contactno"
              name="contactno"
              value={formdata.contactno}
              onChange={handleChange}
              required
              placeholder="Enter your contact number"
            />
      <br/><br/>

         <button type="submit">Register</button>
      </form>



    </div>
  )
}
