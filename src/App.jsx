import React from 'react'
import { useState } from 'react';
import './App.css'

export default function App() {
  const IMGURL = import.meta.env.BASE_URL;

  const [isLoginView, setIsLoginView] = useState(true);
  const [tooglePassword, setTooglePassword] = useState("password");

  function switchView() {
    setIsLoginView(isLoginView === true ? false : true);
  }

  function tooglePwd() {
    setTooglePassword(
      tooglePassword === "password" ? "text" : "password"
    );
  }

  return (
    <div className='app'>
      {isLoginView === true &&
        <div className='login-container'>
          <h2>Sign in with email</h2>

          <div className='input-group'>
            <img className='left-icon' src={IMGURL + "Message.jpg"} alt="" />
            <input type='text' placeholder='Enter a emailID' />
          </div>

          <div className='input-group'>
            <img className='left-icon' src={IMGURL + "picture3.jpg"} alt='' />
            <input type={tooglePassword} placeholder='Enter your password' />
            <img
              className='right-icon'
              src={IMGURL + "picture2.jpg"}
              alt=''
              onClick={() => tooglePwd()}
            />
          </div>

          <p>
            Don't have an account?
            <label onClick={() => switchView()}> Sign Up</label>
          </p>

          <button>Sign In</button>
        </div>
      }

      {isLoginView === false &&
        <div className='signup-container'>
          <h2>Register for a new account</h2>
          <div className='input-group'>
          <img className='left-icon' src={IMGURL+"picture1.jpg"}alt=''/>
          <input type='text'placeholder='First Name'/>
          </div>
          <div className='input-group'>
          <img className='left-icon' src={IMGURL+"picture1.jpg"}alt=''/>
          <input type='text'placeholder='Last Name'/>
          </div>
          <div className='input-group'>
          <img className='left-icon' src={IMGURL+"call.jpg"}alt=''/>
          <input type='text'placeholder='Mobile Number'/>
          </div>
          <div className='input-group'>
          <img className='left-icon' src={IMGURL+"Message.jpg"}alt=''/>
          <input type='text'placeholder='Enter EmailId'/>
          </div>
        <p>if you have account already<label onClick={()=>switchView()}>Sign Up</label></p>
        <button>Create an account</button>
          <p>
            if you have account already
            <label onClick={() => switchView()}> Sign In</label>
          </p>
        </div>
      }
    </div>
  );
}
