const getTenentData = (req, res) => {
  try {
    res.status(200).json({message: "success"})
  } catch (e) {
    res.status(404).json({message: "In valid API call", error: e})
  }
}

const registerTenant = (req, res) => {
  try {

    res.status(200).json({message: "success"})
  } catch (e) {
    res.status(404).json({message: "In valid API call", error: e})
  }
}

module.exports = {
  getTenentData,
  registerTenant
};
