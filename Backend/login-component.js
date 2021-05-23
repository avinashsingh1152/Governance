const firebase = require('./firebaseConfig');
const tenantJS = require("./tenantOperation");

const db = firebase.database;

const loginUserId = (req, res, next) =>{
  try {
    const uid = req.body.uid
    console.log(uid  + "==");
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
      console.log(snapshot.val())
      if (snapshot.exists()){
        const userData = snapshot.val();
        console.log("exists!", userData);
        res.status(200).json({statue: 'success', value: data});
      } else {
        console.log("Not found")
        res.status(200).json({
          status: 'success',
          value: 'Not Found',
          uid: uid
        });
      }
    });
  } catch (e){
    console.log(e)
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
  postTenant,
};
