const express = require("express");
const User = require("../model/userModel");

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const allUser = await User.find();
    res.status(201).json(allUser);
  } catch (error) {
    console.log(error);
  }
});
router.post("/", async (req, res) => {
  const { name, age } = req.body;
  try {
    const userData = await User.create({
      name: name,
      age: age,
    });
    res.status(201).json(userData);
  } catch (error) {
    console.log(error);
  }
});
router.patch("/:id", async (req, res) => {
  const id = req.params.id;
  const { name, age } = req.body;
  try {
    const userUpdate = await User.findByIdAndUpdate(id, req.body ,{
      new : true
    });
    res.status(201).json(userUpdate);
  } catch (error) {
    console.log(error);
  }
});
router.delete("/:id", async (req, res) => {
  const id = req.params.id;
  try {
    const deleteUser = await User.findByIdAndDelete({_id : id })
    res.status(201).json(deleteUser);
  } catch (error) {
    console.log(error);
  }
});
module.exports = router;
