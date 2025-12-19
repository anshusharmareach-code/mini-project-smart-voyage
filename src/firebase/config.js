// Firebase configuration
// Replace these with your Firebase project credentials
// Get them from: https://console.firebase.google.com/

import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'
import { getAnalytics } from "firebase/analytics";

// Your web app's Firebase configuration
// TODO: Replace with your actual Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyAHqPxnQ12RDpqOHN6ELGmgZpVBIOol8lk",
  authDomain: "travelplanner-cba19.firebaseapp.com",
  databaseURL: "https://travelplanner-cba19-default-rtdb.firebaseio.com",
  projectId: "travelplanner-cba19",
  storageBucket: "travelplanner-cba19.firebasestorage.app",
  messagingSenderId: "303532188214",
  appId: "1:303532188214:web:5d8b5b8fe0f859506cae97",
  measurementId: "G-Q1LDM7PBFJ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig)

// Initialize Analytics only in browser environment
let analytics = null
if (typeof window !== 'undefined') {
  try {
    analytics = getAnalytics(app)
  } catch (error) {
    console.warn('Firebase Analytics initialization failed:', error)
  }
}

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app)

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app)

export default app

