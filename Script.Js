javascript
function createPost() {
  const input = document.getElementById("postInput");
  const text = input.value.trim();
  if (text === "") return;

  const postArea = document.getElementById("posts");

  const newPost = document.createElement("div");
  newPost.className = "post";

  newPost.innerHTML = `
    <strong>You</strong>
    <p>text</p>
    <div class="actions">
      <span onclick="like(this)">👍 Like</span> <span class="count">0 likes</span>
      <span>💬 Comment</span>
    </div>
  `;

  postArea.prepend(newPost);
  input.value = "";



 
const countSpan = el.nextElementSibling;
 let current = parseInt(countSpan.textContent) || 0;
  current++;
  countSpan.textContent = `{current} likes`;
}
