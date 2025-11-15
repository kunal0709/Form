








 import React, { useState } from 'react'
import './floder/Apps.css'
 const App = () => {

      const [form,setForm]=useState({
        firstName:'',
       lastName:"",
       email:'',
       streetAddress:""
       , country:'',
       city:"",
       checkbox: false,
       radio:''
       

      })

         function formHandler(e){
        const {name,value,type,checked,addresee}=e.target
    // const name= e.target.name
    // const type= e.target.type
    // const value= e.target.value
    // const checked= e.target.checked
            
        setForm((prev)=>{
          return {
               ...prev ,
                 [name] :  type === "checked" ?checked  : value
          }
        })
         console.log(form);
         }

         
return (
  <div className="form-container">
    <h2>Registration Form</h2>

    <form>

      <label>First Name</label>
      <input type="text" name="firstName" value={form.firstName} onChange={formHandler} placeholder="Enter First Name" />

      <label>Last Name</label>
      <input type="text" name="lastName" value={form.lastName} onChange={formHandler} placeholder="Enter Last Name" />

      <label>Email</label>
      <input type="email" name="email" value={form.email} onChange={formHandler} placeholder="Enter Email" />

      <label>Country</label>
      <select name="country" value={form.country} onChange={formHandler}>
        <option value="">Select Country</option>
        <option value="india">India</option>
        <option value="america">America</option>
        <option value="china">China</option>
      </select>

      <label>Street Address</label>
      <input type="text" name="streetAddress" value={form.streetAddress} onChange={formHandler} placeholder="Street Address" />

      <label>City</label>
      <input type="text" name="city" value={form.city} onChange={formHandler} placeholder="City" />

      <label>By Email</label>

      <div className="checkbox-row">
        <input type="checkbox" name="checkbox" checked={form.checkbox} onChange={formHandler} />
        <span>Receive Updates</span>
      </div>

      <h3>Push Notification</h3>

      <div className="radio-row">
        <input type="radio" name="radio" value="everything" onChange={formHandler} />
        <span>Everything</span>
      </div>

      <div className="radio-row">
        <input type="radio" name="radio" value="same" onChange={formHandler} />
        <span>Same as email</span>
      </div>

      <button className="submit-btn">Submit</button>

    </form>
  </div>
);
 }

   export default App

          
//    return (
//      <div>
//              <form> 
//               <label htmlFor="firstName">first name</label><br />
//                 <input type="text" placeholder='first name' name="firstName" value={form.firstName}  onChange={formHandler}/>
//   <br />
//   <br />
//   <label htmlFor="firstName">last name</label><br />
//    <input type="text" name="lastName" placeholder='Last name' value={form.lastName}  onChange={formHandler}/>
      
//       <br /><br />
//     <label htmlFor="email">email</label>
//          <input type="email"  name='email' placeholder='email Address' value={form.email} onChange={formHandler}/>
           
// <br /><br /><br />

//  <label htmlFor="country">Country</label><br />
//               <select id=""  onChange={formHandler} name="country" value={form.country}>
                
//                  <option value="inidia">india</option>
//                   <option value="america">america</option>
//                    <option value="pakisatan">pakisatan</option>
//                     <option value="china">china</option>
//                      <option value="japan">japan</option>
//               </select>

//                <br /><br />
//                <label htmlFor="">Street Address</label>
              
//                <br />
//                <input type="addres" name='streetAddress' value={form.streetAddress}  onChange={formHandler} />

//                <br />
//    <label htmlFor=""> city</label> 
//      <input type="text"  name='city'  value={form.city} onChange={formHandler} />
//                <br />
//                <label htmlFor=""> by email</label>
//                <br />
//                <label htmlFor=""></label>
//                <input type="checkbox" onChange={formHandler}  name='checkbox' value={form.checkbox}     />
//                <br /><br />
//                 <input type="checkbox"  onChange={formHandler} name='checkbox' value={form.checkbox} />
//                 <br /><br />
//                  <input type="checkbox"  onChange={formHandler} name='checkbox' value={form.checkbox}/>
//                  <br />
//                  <br /><br />
//                  <h3>push Notification</h3>

//                    <br />
//                    <br />
//                     <label htmlFor="">everything</label>
//                    <input type="radio"  />
//                    <br /><br />
//                    <label htmlFor="">same as email</label>
//                     <input type="radio" onChange={formHandler} name="radio" value={form.radio}/>

                    
//                 </form>
//               </div>
//    )
//  }
 
//   export default App
 
