import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
    apiKey: "AIzaSyAfus6eL83EZ9rpan79oALiapUsa1slcqE",
    authDomain: "userdashboard-b06c3.firebaseapp.com",
    projectId: "userdashboard-b06c3",
    storageBucket: "userdashboard-b06c3.firebasestorage.app",
    messagingSenderId: "916851380695",
    appId: "1:916851380695:web:6efdbd111392849883bb92",
    databaseURL:"https://userdashboard-b06c3-default-rtdb.firebaseio.com",
  };

  export const app = initializeApp(firebaseConfig);
  export const storage = getStorage(app);
  const firestore = getFirestore(app);