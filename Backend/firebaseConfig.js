const firebase = require("firebase/app");
const admin = require("firebase-admin");
require("firebase/auth");
require("firebase/database");
require("firebase/storage");

const firebaseConfig = {
  apiKey: "AIzaSyBTWpPnPqnALhMEZovvz2Y-C18Z7NMx5Vw",
  authDomain: "governance-da1f4.firebaseapp.com",
  databaseURL: "https://governance-da1f4.firebaseio.com",
  projectId: "governance-da1f4",
  storageBucket: "governance-da1f4.appspot.com",
  messagingSenderId: "187438228109",
  appId: "1:187438228109:web:d644e366f2d07623b3b8c4",
  measurementId: "G-KW57N7WFST",
};

firebase.initializeApp(firebaseConfig);
const database = firebase.database();
const storage = firebase.storage();


module.exports = {
  firebase,
  admin,
  database,
  storage
};
