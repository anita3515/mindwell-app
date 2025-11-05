// src/firebase.js
import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: 'AIzaSyC7oQEozcPW9ATi5dcA67gVxNeNOvF_ZCc',
  authDomain: 'mindwell-99515.firebaseapp.com',
  projectId: 'mindwell-99515',
  appId: '1:495179634075:web:1fe746ec6eac98271a3d3e',
  storageBucket: 'mindwell-99515.firebasestorage.app',
  messagingSenderId: '495179634075'
}

const app = initializeApp(firebaseConfig)
export const auth = getAuth(app)
export const db = getFirestore(app)