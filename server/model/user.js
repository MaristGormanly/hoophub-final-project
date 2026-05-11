console.log("[user model] loaded");

class User {
  constructor(firstName, lastName, email) {
    this.firstName = firstName;
    this.lastName = lastName;
    this.email = email;
  }
}

exports.createUser = function (firstName, lastName, email) {
  return new User(firstName, lastName, email);
};