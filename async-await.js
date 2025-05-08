async function getUsers() {
  let response = await fetch(`https://jsonplaceholder.typicode.com/users`);
  let json = await response.json();
  addUsersToPage(json);
}

async function getPosts(id) {
  let response = await fetch(
    `https://jsonplaceholder.typicode.com/posts?userId=${id}`
  );
  let json = await response.json();
  addPostsToPage(json);
}

function addUsersToPage(data) {
  let userDiv = document.querySelector(".container .user");
  let htmlUser = "";
  data.forEach((user) => {
    htmlUser += `
      <div class="cont" data-id="${user.id}">
        <h4 class="name">${user.name}</h4>
        <p class="email">${user.email}</p>
      </div>
    `;
  });

  userDiv.innerHTML = htmlUser;

  const allUsers = document.querySelectorAll(".container .user .cont");

  // Add active to first element and load posts
  allUsers[0].classList.add("active");
  getPosts(allUsers[0].dataset.id);

  allUsers.forEach((el) => {
    el.addEventListener("click", async () => {
      allUsers.forEach((item) => item.classList.remove("active"));
      el.classList.add("active");

      let id = el.dataset.id;
      await getPosts(id);
    });
  });
}

function addPostsToPage(data) {
  let postsDiv = document.querySelector(".container .content");
  let htmlPosts = "";
  data.forEach((post) => {
    htmlPosts += `
      <div class="posts" data-id="${post.id}">
        <h3 class="name">${post.title}</h3>
        <p class="email">${post.body}</p>
      </div>
    `;
  });
  postsDiv.innerHTML = htmlPosts;
}

async function init() {
  await getUsers();
}

init();
