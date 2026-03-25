// Load saved thoughts or start empty
let thoughts = JSON.parse(localStorage.getItem("thoughts")) || [];

// Select elements
const feed = document.getElementById("feed");
const input = document.getElementById("thoughtInput");
const postBtn = document.getElementById("postBtn");

// Display all thoughts
function displayThoughts() {
  feed.innerHTML = "";

  thoughts.forEach((t, index) => {
    const post = document.createElement("div");

    post.innerHTML = `
      <p>${t.text}</p>
      <button onclick="likePost(${index})">❤️ ${t.likes}</button>
      <button onclick="deletePost(${index})">🗑️ Delete</button>
    `;

    feed.appendChild(post);
  });
}

// Add a new thought
function postThought() {
  const text = input.value;

  if (text.trim() === "") return;

  thoughts.unshift({
    text: text,
    likes: 0
  });

  localStorage.setItem("thoughts", JSON.stringify(thoughts));
  input.value = "";

  displayThoughts();
}

// Like a post
function likePost(index) {
  thoughts[index].likes++;
  localStorage.setItem("thoughts", JSON.stringify(thoughts));
  displayThoughts();
}

// Delete a post
function deletePost(index) {
  thoughts.splice(index, 1);
  localStorage.setItem("thoughts", JSON.stringify(thoughts));
  displayThoughts();
}

// Toggle dark/light mode
function toggleMode() {
  document.body.classList.toggle("light");
}

// Button click event
postBtn.addEventListener("click", postThought);

// Load posts on start
displayThoughts();