const postForm = document.getElementById("postForm");
const postsDiv = document.getElementById("posts");

let posts = JSON.parse(localStorage.getItem("posts")) || [];

// Afficher les articles
function renderPosts() {
  postsDiv.innerHTML = "";
  posts.forEach((post, index) => {
    postsDiv.innerHTML += `
      <div class="col-md-6">
        <div class="card shadow-sm post-card">
          <div class="card-body">
            <h5 class="card-title">${post.title}</h5>
            <p class="card-text">${post.content}</p>
            <div class="d-flex justify-content-between">
              <button class="btn btn-sm btn-success" onclick="editPost(${index})">✏️ Modifier</button>
              <button class="btn btn-sm btn-danger" onclick="deletePost(${index})">🗑️ Supprimer</button>
            </div>
          </div>
        </div>
      </div>
    `;
  });
}

// Ajouter un article
postForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const title = document.getElementById("title").value;
  const content = document.getElementById("content").value;

  posts.push({ title, content });
  localStorage.setItem("posts", JSON.stringify(posts));

  postForm.reset();
  renderPosts();
});

// Modifier un article
function editPost(index) {
  const newTitle = prompt("Modifier le titre :", posts[index].title);
  const newContent = prompt("Modifier le contenu :", posts[index].content);

  if (newTitle && newContent) {
    posts[index] = { title: newTitle, content: newContent };
    localStorage.setItem("posts", JSON.stringify(posts));
    renderPosts();
  }
}

// Supprimer un article
function deletePost(index) {
  if (confirm("Voulez-vous vraiment supprimer cet article ?")) {
    posts.splice(index, 1);
    localStorage.setItem("posts", JSON.stringify(posts));
    renderPosts();
  }
}

// Initialisation
renderPosts();
