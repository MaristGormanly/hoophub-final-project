console.log("[userController] loaded");

const User = require("../model/user");

let users = [];

let user1 = User.createUser("Brian", "Gormanly", "brian@example.com");
let user2 = User.createUser("Ty", "Dean", "ty@example.com");
let user3 = User.createUser("Jordan", "Smith", "jordan@example.com");

users.push(user1);
users.push(user2);
users.push(user3);

exports.getAllUsers = (req, res) => {
  res.setHeader("Content-Type", "application/json");
  res.send(users);
};

exports.getUser = (req, res) => {
  res.setHeader("Content-Type", "application/json");
  res.send(users[req.params.index]);
};

exports.saveUser = (req, res) => {
  let newUser = User.createUser(
    req.body.firstName,
    req.body.lastName,
    req.body.email
  );

  users.push(newUser);
  res.setHeader("Content-Type", "application/json");
  res.send(users);
};

exports.updateUser = (req, res) => {
  let index = req.params.index;

  users[index] = User.createUser(
    req.body.firstName,
    req.body.lastName,
    req.body.email
  );

  res.setHeader("Content-Type", "application/json");
  res.send(users);
};

exports.patchUser = (req, res) => {
  let index = req.params.index;
  let user = users[index];

  if (req.body.firstName !== undefined) {
    user.firstName = req.body.firstName;
  }

  if (req.body.lastName !== undefined) {
    user.lastName = req.body.lastName;
  }

  if (req.body.email !== undefined) {
    user.email = req.body.email;
  }

  res.setHeader("Content-Type", "application/json");
  res.send(users);
};

exports.deleteUser = (req, res) => {
  let index = req.params.index;
  users.splice(index, 1);

  res.setHeader("Content-Type", "application/json");
  res.send(users);
};