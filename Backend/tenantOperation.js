const firebase = require('./firebaseConfig');
const db = firebase.database;
const getTenentData = (req, res) => {
  try {
    res.status(200).json({message: "success"})
  } catch (e) {
    res.status(404).json({message: "In valid API call", error: e})
  }
}

const registerTenant = (req, res) => {
  try {
    console.log("asdasd");
    db.ref('tenant').child(
      'mike').set({'firstName': "Avinash", 'lastName': "Singh", 'gender': "male",
             'dateOfBirth': "6-11-1999"})
    res.status(200).json({message: "success"})
  } catch (e) {
    console.log(e);
    res.status(404).json({message: "In valid API call", error: e})
  }
}

module.exports = {
  getTenentData,
  registerTenant
};
