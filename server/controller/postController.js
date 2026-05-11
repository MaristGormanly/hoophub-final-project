console.log("[postController] loaded");

const postService = require("../service/postService");

exports.getAllPosts = (req, res) => {
  postService.getAllPosts((error, posts) => {
    if (error) {
      res.status(500).send({ error: error.message });
    } else {
      res.setHeader("Content-Type", "application/json");
      res.send(posts);
    }
  });
};

exports.getPost = (req, res) => {
  postService.getPost(req.params.index, (error, post) => {
    if (error) {
      res.status(500).send({ error: error.message });
    } else {
      res.setHeader("Content-Type", "application/json");
      res.send(post);
    }
  });
};

exports.savePost = (req, res) => {
  postService.savePost(
    req.body.title,
    req.body.body,
    req.body.author,
    (error, posts) => {
      if (error) {
        res.status(500).send({ error: error.message });
      } else {
        res.setHeader("Content-Type", "application/json");
        res.send(posts);
      }
    }
  );
};

exports.updatePost = (req, res) => {
  postService.updatePost(
    req.params.index,
    req.body.title,
    req.body.body,
    req.body.author,
    (error, posts) => {
      if (error) {
        res.status(500).send({ error: error.message });
      } else {
        res.setHeader("Content-Type", "application/json");
        res.send(posts);
      }
    }
  );
};

exports.patchPost = (req, res) => {
  postService.patchPost(
    req.params.index,
    req.body.title,
    req.body.body,
    req.body.author,
    (error, posts) => {
      if (error) {
        res.status(500).send({ error: error.message });
      } else {
        res.setHeader("Content-Type", "application/json");
        res.send(posts);
      }
    }
  );
};

exports.deletePost = (req, res) => {
  postService.deletePost(req.params.index, (error, posts) => {
    if (error) {
      res.status(500).send({ error: error.message });
    } else {
      res.setHeader("Content-Type", "application/json");
      res.send(posts);
    }
  });
};