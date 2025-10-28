// Firebase Configuration
const firebaseConfig = {
  apiKey: "AIzaSyA4fAfOSF5XGNh5gwT9g3CU7AtuBnSh2uM",
  authDomain: "immune-tracker-fb-change.firebaseapp.com",
  databaseURL: "https://immune-tracker-fb-change-default-rtdb.firebaseio.com",
  projectId: "immune-tracker-fb-change",
  storageBucket: "immune-tracker-fb-change.firebasestorage.app",
  messagingSenderId: "253390468329",
  appId: "1:253390468329:web:589e05467a4535101b6c78",
  measurementId: "G-NF6LK6R2WB"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const database = firebase.database();
