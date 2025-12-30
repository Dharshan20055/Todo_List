// firebase/connect.js
import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

// Your Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyAJ8kaRQBc9_E_tw2TenjlhGCxe0bOSHwA",
  authDomain: "react-todo-crud-1b518.firebaseapp.com",
  databaseURL: "https://react-todo-crud-1b518-default-rtdb.firebaseio.com", 
  projectId: "react-todo-crud-1b518",
  storageBucket: "react-todo-crud-1b518.appspot.com",
  messagingSenderId: "1038147695732",
  appId: "1:1038147695732:web:bd0ab7bfd7b5abcb820d21",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Get database
const db = getDatabase(app);

export { db };
