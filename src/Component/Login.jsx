import { GoogleAuthProvider, signInWithPopup, signOut } from 'firebase/auth';
import React, { useState } from 'react';
import { auth } from '../Firebase/Firebase.init';


const provider=new GoogleAuthProvider()

const Login = () => {
    const [user,setuser]=useState(null);
    

    const hendlesingout=()=>{
        signOut(auth)
        .then(()=>{
           alert("Sign-out successful."); 
           setuser(null)
        })
        .catch(()=>{
            alert(" An error happened");
        })
       
        // console.log('ok')
    }
    const hendle=()=>{
        // console.log('ok')
        signInWithPopup(auth,provider)
        .then(result=>{
            setuser(result.user);
        })
        .catch(error=>{
            console.log(error)
        })
    }
    return (
      <div>
        <h1>this is login</h1>
        {/* <button onClick={hendle}>Sing in with Google</button> */}

        <h4> name:{user?.displayName}</h4>
        <p>email:{user?.email}</p>
        <img src={user?.photoURL} alt="" />
        {user ? (
          <button onClick={hendlesingout}>sing out</button>
        ) : (
          <button onClick={hendle}>Sing in with Google</button>
        )}
        {/* <button onClick={hendlesingout}>sing out</button> */}
      </div>
    );
};

export default Login;