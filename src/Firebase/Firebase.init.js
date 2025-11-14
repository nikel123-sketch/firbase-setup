// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";


// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD-J-KvGrcu17hTjbowyASbMazadBaENCw",
  authDomain: "fir-7ac68.firebaseapp.com",
  projectId: "fir-7ac68",
  storageBucket: "fir-7ac68.firebasestorage.app",
  messagingSenderId: "314567542143",
  appId: "1:314567542143:web:7aa315500816e35f27064a"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Initialize Firebase Authentication and get a reference to the service
 export const auth = getAuth(app);