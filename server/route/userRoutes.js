const express = require("express");
const router = express.Router();
const userController = require("../controller/userController");

console.log("[userRoutes] initialized");

router.route("/")
  .get((req, res) => {
    userController.getAllUsers(req, res);
  })
  .post((req, res) => {
    userController.saveUser(req, res);
  });

router.route("/:index")
  .get((req, res) => {
    userController.getUser(req, res);
  })
  .put((req, res) => {
    userController.updateUser(req, res);
  })
  .patch((req, res) => {
    userController.patchUser(req, res);
  })
  .delete((req, res) => {
    userController.deleteUser(req, res);
  });

module.exports = router;