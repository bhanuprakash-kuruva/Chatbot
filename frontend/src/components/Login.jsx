import React from 'react';
import { Link,useNavigate} from 'react-router-dom';
import './login.css';
import bot from './Home/dalle-bo2.webp'
import {Bot} from 'lucide-react'
import {useState,useEffect} from 'react';
import {Mail,Lock} from 'lucide-react';
// import Foot from './Foot';
const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [currUser,setCurrUser] = useState('')
  const [userType,setUserType] =useState('')
  const [show,setShow] = useState(false);
  const navigate = useNavigate();

  function validateEmail(email) {
    const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return regex.test(email);
  }

 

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
    if (userType !== '') {
      if(userType==='ADMIN' && password ==='Admin@chabot2005'){
        setShow(true);
      }
    }
  }, [userType]);

  useEffect(() => {
    if (password !== '') {
      if (validatePassword(password)) {
        console.log("Password is valid...");
      } else {
        console.log("Invalid Password");
      }
    }
  }, [password]);

  const submitHandler=async(e)=>{
    e.preventDefault();
    const response= await fetch('http://localhost:8090/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        
        email: email,
        password: password
      }),
    })
      .then(response => response.json())
      .then(data => {
        const dataToSend = {
          email:email,
        show:show,
      userType:userType}
        navigate('/chatbot',{state:dataToSend})
        console.log('Success:', data);
      })
      .catch((error) => {
        console.error('Error:', error);
      });
      setEmail('');
      setCurrUser(email);
      setPassword('');
  }

  return (
    <div className='full' style={{ backgroundImage: `url(${bot})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
      <div className="place">
          <div style={{textAlign:'center'}}><Bot /></div>
          <h1 style={{fontSize:'25px',margin:'15px',fontWeight:'bolder'}}>Welcome Back </h1>
          <div>
          <div className='input-wrapper'>
          <input type="email" name="email" id="email" placeholder='Enter your email' onChange={(e) => setEmail(e.target.value)} className='ino' required/>  
          <div className="input-icon">
          
          {email!==''?(validateEmail(email)?<Mail color='green'/>:<Mail color='red'/>):<Mail background="none"/>}
          </div>
          
          </div>
          </div><br />
          <div className='input-wrapper'>
          <input type="password" name="password" id="password" placeholder='Enter password' onChange={(e) => { setPassword(e.target.value) }} className='ino' required/>
          <div className="input-icon">
          {password!==''?(validatePassword(password)?<Lock color='green'/>:<Lock color='red'/>):<Lock />}
          </div>
          </div>
          <div className='input-wrapper' style={{margin:'15px'}}>
          <input type="text" name="userType" id="userType" placeholder='Enter user Type ADMIN / USER' onChange={(e) => { setUserType(e.target.value) }} className='ino' required/>
         
          </div>
          <p>Don't have an account? <span className='spa'><Link to='/signup'>Register</Link></span></p>
          <div >
            <button className="btn" onClick={submitHandler}>Get Started</button>
          </div>

          {/* <Foot/> */}
      </div>
      
    </div>
  );
};

export default Login;

