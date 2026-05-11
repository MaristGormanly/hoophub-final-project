const express = require("express");
const router = express.Router();
const postController = require("../controller/postController");

console.log("[postRoutes] initialized");

router.route("/")
  .get((req, res) => {
    postController.getAllPosts(req, res);
  })
  .post((req, res) => {
    postController.savePost(req, res);
  });

router.route("/:index")
  .get((req, res) => {
    postController.getPost(req, res);
  })
  .put((req, res) => {
    postController.updatePost(req, res);
  })
  .patch((req, res) => {
    postController.patchPost(req, res);
  })
  .delete((req, res) => {
    postController.deletePost(req, res);
  });

module.exports = router;