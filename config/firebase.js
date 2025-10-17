 import firebase from 'firebase';

const firebaseConfig = {
  apiKey: "AIzaSyDumMboiojQY3AAYf48Wt-8i8MMoRFkIM0",
  authDomain: "poe-2024-2-64774.firebaseapp.com",
  databaseURL: "https://poe-2024-2-64774-default-rtdb.firebaseio.com",
  projectId: "poe-2024-2-64774",
  storageBucket: "poe-2024-2-64774.firebasestorage.app",
  messagingSenderId: "277582483876",
  appId: "1:277582483876:web:4612493de923a17b20b131",
  measurementId: "G-0Q9TWXYXRY"
};

if (!firebase.apps.length){
  firebase.initializeApp(firebaseConfig);
}

export const database = firebase.database();