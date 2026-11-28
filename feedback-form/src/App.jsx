import { useState } from 'react'
import './App.css'

function App() {
  const [formData,setFormData]=useState({
    name: "",
    email: "",
    feedback:""

  });


    function handleChange(event){
      const name= event.target.name;
      const value = event.target.value;
      
       setFormData((prevData) => ({
    ...prevData,
    [name]: value
}));

}
  return (
    <>
     <div className='input-field'>
     <label htmlFor="name">Enter your name</label> 
        <input className='input-name'
         type="text"
          id= "name"
          name="name"
          value = {formData.name}
          placeholder='Enter your name'
          onChange={handleChange}
     />
    <label htmlFor="email">enter your email: </label>
       <input 
          type="email"
          id= "email"
          name = "email"
          value = {formData.email}
          placeholder='Enter your email'
          onChange={handleChange}

    />

    <label htmlFor="feedback">enter your feedback : </label>
        <textarea 
          id= "feedback"
          name = "feedback"
          value = {formData.feedback}
          placeholder='Enter your feedback' 
           onChange={handleChange}   
           maxLength={200}
    
    />  
      <p className='characters'>Characters: {formData.feedback.length}</p>
      </div>
      <pre>{JSON.stringify(formData, null, 2)}</pre>
    </>
  )
}

export default App
