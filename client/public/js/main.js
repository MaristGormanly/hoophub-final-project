let posts = [];
let loggedInUser = null;

function loadPosts() {
  fetch("/api/post")
    .then((response) => response.json())
    .then((data) => {
      posts = data;
      renderFeed(posts);
    })
    .catch((error) => {
      console.log("Error loading posts:", error);
    });
}

function renderFeed(postArray) {
  const feedContainer = document.getElementById("feed");
  if (!feedContainer) return;

  feedContainer.innerHTML = "";

  postArray.forEach((post) => {
    const postCard = document.createElement("article");
    postCard.classList.add("post-card");

    postCard.innerHTML = `
      <h4>${post.title}</h4>
      <p>${post.body}</p>
      <small>Posted by: ${post.author}</small>
    `;

    feedContainer.appendChild(postCard);
  });
}

function filterPosts(filter) {
  if (filter === "all") {
    renderFeed(posts);
  } else {
    const filteredPosts = posts.filter((post) => {
      return (
        post.title.toLowerCase().includes(filter) ||
        post.body.toLowerCase().includes(filter)
      );
    });

    renderFeed(filteredPosts);
  }
}

function loadUsers() {
  fetch("/api/user")
    .then((response) => response.json())
    .then((users) => {
      const userList = document.getElementById("userList");

      if (!userList) return;

      userList.innerHTML = "";

      users.forEach((user) => {
        const userButton = document.createElement("button");
        userButton.innerText = `${user.firstName} ${user.lastName}`;
        userButton.classList.add("user-button");

        userButton.addEventListener("click", () => {
          loggedInUser = user;

          const welcomeMessage = document.getElementById("welcomeMessage");
          welcomeMessage.innerText = `Welcome, ${user.firstName}`;

          const authorInput = document.getElementById("postAuthor");
          if (authorInput) {
            authorInput.value = `${user.firstName} ${user.lastName}`;
          }
        });

        userList.appendChild(userButton);
      });
    })
    .catch((error) => {
      console.log("Error loading users:", error);
    });
}

const allBtn = document.getElementById("allBtn");
const runBtn = document.getElementById("runBtn");
const gearBtn = document.getElementById("gearBtn");

if (allBtn) {
  allBtn.addEventListener("click", () => filterPosts("all"));
}

if (runBtn) {
  runBtn.addEventListener("click", () => filterPosts("run"));
}

if (gearBtn) {
  gearBtn.addEventListener("click", () => filterPosts("gear"));
}

const postForm = document.getElementById("postForm");

if (postForm) {
  postForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const title = document.getElementById("postTitle").value;
    const body = document.getElementById("postBody").value;
    const author = document.getElementById("postAuthor").value;

    const newPost = {
      title: title,
      body: body,
      author: author
    };

    fetch("/api/post", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(newPost)
    })
      .then((response) => response.json())
      .then((data) => {
        posts = data;
        renderFeed(posts);
        postForm.reset();

        if (loggedInUser) {
          document.getElementById("postAuthor").value =
            `${loggedInUser.firstName} ${loggedInUser.lastName}`;
        }
      })
      .catch((error) => {
        console.log("Error creating post:", error);
      });
  });
}

loadUsers();
loadPosts();