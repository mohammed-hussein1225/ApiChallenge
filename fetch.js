function getUsers() {
  // API الطريقة الجديدة لاستخدام
  return new Promise((resolve, reject) => {
    fetch(`https://jsonplaceholder.typicode.com/users`)
      .then((response) => {
        if (response.ok) {
          return response.json();
        }
      })
      .then((users) => {
        addusersToPage(users);
        resolve();
      })
      .catch((error) => reject(error));
  });
}

function getPosts(id) {
  // API الطريقة الجديدة لاستخدام
  fetch(`https://jsonplaceholder.typicode.com/posts?userId=${id}`)
    .then((response) => {
      if (response.ok) {
        return response.json();
      }
    })
    .then((posts) => {
      addPostsToPage(posts);
    })
    .catch((error) => alert(error));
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
getUsers()
  .then(() => {
    getPosts(1);
  })
  .catch((error) => alert(error));
