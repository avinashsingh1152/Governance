const firebase = require("firebase/app");
const admin = require("firebase-admin");
const tenantJS = require("./tenantOperation");

require("firebase/auth");
require("firebase/database");
require("firebase/storage");

var firebaseConfig = {
  apiKey: "AIzaSyBTWpPnPqnALhMEZovvz2Y-C18Z7NMx5Vw",
  authDomain: "governance-da1f4.firebaseapp.com",
  databaseURL: "https://governance-da1f4.firebaseio.com",
  projectId: "governance-da1f4",
  storageBucket: "governance-da1f4.appspot.com",
  messagingSenderId: "187438228109",
  appId: "1:187438228109:web:d644e366f2d07623b3b8c4",
  measurementId: "G-KW57N7WFST"
};

firebase.initializeApp(firebaseConfig);
const database = firebase.database();
const storage = firebase.storage();

const db = firebase.database();

const loginUserId = (req, res, next) =>{
  try {
    const uid = req.body.uid
    console.log(uid)
    // db.ref().child("default").child(uid).once("value", snapshort => {
    //   const data = snapshort.val();
    //   console.log(snapshort);
    //   if (data === null) {
    //     res.status(200).json({
    //       status: 'success',
    //       value: 'Not Found',
    //       uid: uid
    //     });
    //   } else {
    //     res.status(200).json({statue: 'success', value: data});
    //   }
    // });
    db.ref().child("default").equalTo(uid).once("value",snapshot => {
      if (snapshot.exists()){
        const userData = snapshot.val();
        console.log("exists!", userData);
        res.status(200).json({statue: 'success', value: data});
      } else {
        res.status(200).json({
          status: 'success',
          value: 'Not Found',
          uid: uid
        });
      }
    });
  } catch (e){
    res.status(404).json({message: "In valid API call", error: e})
  }
};

const postTenant = (req, res, next) => {

}

const getTypeResponse = (req, res, next) => {
  const type = req.body.type;
  const id = req.body.uid;
  if(type === 'Tenent'){
    tenantJS.getTenentData(id, res);
  }
}

module.exports = {
  loginUserId,
  getTypeResponse,
  firebase,
  admin,
  postTenant
};
