import React, { useEffect, useState } from 'react';
import { Link,useNavigate } from 'react-router-dom';

import { CircleCheck, CircleX, Mail, Lock } from 'lucide-react';
import './page.css';
// import Foot from './Foot';
import {Bot} from 'lucide-react'
const Page = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const navigate = useNavigate();
  function validateEmail(email) {
    const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return regex.test(email);
  }

  const Green = () => {
    return <CircleCheck color="green" />;
  };

  const Red = () => {
    return <CircleX color="red" />;
  };

  function validatePassword(password) {
    return (
      password.length >= 8 &&
      /[A-Z]/.test(password) &&
      /[a-z]/.test(password) &&
      /[0-9]/.test(password) &&
      /[!@#$%^&*]/.test(password)
    );
  }

  useEffect(() => {
    if (email !== '') {
      if (validateEmail(email)) {
        console.log("Email is valid...");
      } else {
        console.log("Invalid Email");
      }
    }
  }, [email]);

  useEffect(() => {
    if (password !== '') {
      if (validatePassword(password)) {
        console.log("Password is valid...");
      } else {
        console.log("Invalid Password");
      }
    }
  }, [password]);

  const submitHandler = async (e) => {
    e.preventDefault();
    //   try{
    //     await axios.post("http://localhost:8090/",{
    //       firstName,
    //       lastName,
    //       email,
    //       password,
    //     })
    //   }catch(err){
    //     console.log(error);
    //   }
    fetch('http://localhost:8090/signup', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        firstName: firstName,
        lastName: lastName,
        email: email,
        password: password
      }),
    })
      .then(response => response.json())
      .then(data => {
        
        navigate('/login')
        console.log('Success:', data);
      })
      .catch((error) => {
        console.error('Error:', error);
      });
      setEmail('');
      setFirstName('');
      setLastName('');
      setPassword('');
  }
  
  return (
    <div className='page' >
      <form action="POST" >
      <div style={{textAlign:'center',margin:'10px'}}><Bot /></div>
        <h1 style={{textAlign:'center',fontWeight:'500',fontSize:'30px'}}>Create an account</h1>
        <p>
          {/* Already have an account?<Link to="/Login" color='rgb(129, 182, 250)'>Login</Link> */}
        </p>

        <div className="enter" >

          <input
            name="firstName"
            id="firstName"

            onChange={(e) => setFirstName(e.target.value)}
            type="text" placeholder='First Name' className='i' required />
          <input
            name="lastName"
            id="lastName"

            onChange={(e) => setLastName(e.target.value)}
            type="text" placeholder='Last Name' className='i' required />
          <div className='input-wrapper'>

            <input
              type="email"
              name="email"
              id="email"
              placeholder='Email'
              onChange={(e) => setEmail(e.target.value)}
              className='ins'
              required
            />
            <div className="input-icon">
              {email !== '' ? (validateEmail(email) ? <Green /> : <Red />) : <Mail />}
            </div>
          </div>

          <div className='input-wrapper'>
            <input
              type="password"
              placeholder='Enter your password'
              onChange={(e) => { setPassword(e.target.value); }}
              className='ins'
              required
            />
            <div className="input-icon">
              {password !== '' ? (validatePassword(password) ? <Green /> : <Red />) : <Lock />}
            </div>
          </div>
          <label>
            <input type="checkbox" name="terms" required />
            I accept the <Link to='/TandC' color='rgb(129, 182, 250)' ><span className='spanStyle'>Terms & Conditions</span></Link>
          </label>
        </div>
        <div>
          <button type="submit" className="btn" onClick={submitHandler}>Create an account
            {/* <Link to='/chatbot'>Create an account</Link> */}
            </button>
        </div>
      </form>
      {/* <Foot /> */}
    </div>
  );
};

export default Page;


