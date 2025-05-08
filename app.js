function getUsers() {
  // API الطريقة القديمة لاستخدام
  let request = new XMLHttpRequest();
  request.open("GET", `https://jsonplaceholder.typicode.com/users`);
  request.responseType = "json";
  request.setRequestHeader("Accept", "application/json");
  request.setRequestHeader("Content-Type", "application/json");
  request.send();
  request.onload = function () {
    if (request.status >= 200 && request.status < 300) {
      let data = request.response;
      addusersToPage(data);
    } else {
      console.error("Can't Get Data from Server");
    }
  };
}
function getPosts(id) {
  // API الطريقة القديمة لاستخدام
  let request = new XMLHttpRequest();
  request.open(
    "GET",
    `https://jsonplaceholder.typicode.com/posts?userId=${id}`
  );
  request.responseType = "json";
  request.setRequestHeader("Accept", "application/json");
  request.setRequestHeader("Content-Type", "application/json");
  request.send();
  request.onload = function () {
    if (request.status >= 200 && request.status < 300) {
      let data = request.response;
      addPostsToPage(data);
    } else {
      console.error("Can't Get Data from Server");
    }
  };
}

function addusersToPage(data) {
  let UserDiv = document.querySelector(".container .user");

  let HTMLUSer = "";
  data.forEach((user) => {
    HTMLUSer += `
      <div class="cont" data-id="${user.id}">
        <h4 class="name">${user.name}</h4>
        <p class="email">${user.email}</p>
      </div>
    `;
  });
  UserDiv.innerHTML = HTMLUSer;

  // add class Active to Element
  const allUsers = document.querySelectorAll(".container .user .cont");

  // add class active to first Element
  document.querySelector(".container .user .cont").classList.add("active");

  allUsers.forEach((el) => {
    el.addEventListener("click", () => {
      let id = el.dataset.id;
      getPosts(id);
      allUsers.forEach((item) => item.classList.remove("active"));
      el.classList.add("active");
    });
  });
}

function addPostsToPage(data) {
  let postsDiv = document.querySelector(".container .content");
  let HTMLPosts = "";
  data.forEach((user) => {
    HTMLPosts += `
      <div class="posts">
        <h3 class="name">${user.title}</h3>
        <h4 class="email">${user.body}</h4>
      </div>
    `;
  });
  postsDiv.innerHTML = HTMLPosts;
}

// call function
getUsers();
getPosts(1);
