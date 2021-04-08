const getTenentData = (id, res) => {
  try {
    res.send(200).json({message: "success"})
  } catch (e) {
    res.send(404).json({message: "In valid API call", error: e})
  }
}

module.exports = {
  getTenentData
};
