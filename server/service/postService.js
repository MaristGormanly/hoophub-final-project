console.log("[postService] loaded");

const db = require("../db/database");

exports.getAllPosts = (callback) => {
  db.all("SELECT * FROM posts", [], (error, rows) => {
    callback(error, rows);
  });
};

exports.getPost = (id, callback) => {
  db.get("SELECT * FROM posts WHERE id = ?", [id], (error, row) => {
    callback(error, row);
  });
};

exports.savePost = (title, body, author, callback) => {
  const sql = "INSERT INTO posts (title, body, author) VALUES (?, ?, ?)";

  db.run(sql, [title, body, author], function (error) {
    if (error) {
      callback(error, null);
    } else {
      exports.getAllPosts(callback);
    }
  });
};

exports.updatePost = (id, title, body, author, callback) => {
  const sql = "UPDATE posts SET title = ?, body = ?, author = ? WHERE id = ?";

  db.run(sql, [title, body, author, id], function (error) {
    if (error) {
      callback(error, null);
    } else {
      exports.getAllPosts(callback);
    }
  });
};

exports.patchPost = (id, title, body, author, callback) => {
  const fields = [];
  const values = [];

  if (title !== undefined) {
    fields.push("title = ?");
    values.push(title);
  }

  if (body !== undefined) {
    fields.push("body = ?");
    values.push(body);
  }

  if (author !== undefined) {
    fields.push("author = ?");
    values.push(author);
  }

  if (fields.length === 0) {
    exports.getAllPosts(callback);
    return;
  }

  values.push(id);

  const sql = `UPDATE posts SET ${fields.join(", ")} WHERE id = ?`;

  db.run(sql, values, function (error) {
    if (error) {
      callback(error, null);
    } else {
      exports.getAllPosts(callback);
    }
  });
};

exports.deletePost = (id, callback) => {
  db.run("DELETE FROM posts WHERE id = ?", [id], function (error) {
    if (error) {
      callback(error, null);
    } else {
      exports.getAllPosts(callback);
    }
  });
};