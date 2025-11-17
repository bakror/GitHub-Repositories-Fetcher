import Swal from "https://cdn.jsdelivr.net/npm/sweetalert2@11.22.3/+esm";

// ====== Main Variables ======
let theInp = document.querySelector(".get-repos input"); // Input for GitHub username
let getBtn = document.querySelector(".get-repos .get-button"); // Button to fetch repos
let reposData = document.querySelector(".show-data"); // Container to display repos

// ====== Button Click Event ======
getBtn.onclick = function () {
  getRepos(); // Call function to fetch repos
};

// ====== Get Repos Function ======
function getRepos() {
  // Check if input is empty
  if (theInp.value.trim() === "") {
    Swal.fire({
      icon: "error",
      title: "Error",
      text: "Please enter a valid username",
    });
    return;
  }

  let username = theInp.value.trim();

  // Fetch user's repositories from GitHub API using a personal access token
  fetch(`https://api.github.com/users/${username}/repos`, {
    headers: {
      Authorization: `token YOUR_GITHUB_TOKEN_HERE`,
    },
  })
    .then((res) => {
      if (!res.ok) {
        // Throw error if user not found
        throw new Error("User not found");
      }
      return res.json();
    })
    .then((data) => {
      // Clear the container before adding new repos
      reposData.innerHTML = "";

      // If no repos
      if (data.length === 0) {
        reposData.innerHTML = "<p>No repositories found for this user</p>";
        theInp.value = "";
        return;
      }

      // Loop through repositories and create DOM elements
      data.forEach((repo) => {
        let repoItem = document.createElement("div"); // Main div for repo
        repoItem.classList.add("repo-box");

        // Repo Name Text
        let span = document.createElement("span");
        span.textContent = `Name: `;
        repoItem.textContent = `${repo.name}`;

        // Create repo URL link
        let theUrl = document.createElement("a");
        theUrl.href = `https://github.com/${username}/${repo.name}`;
        theUrl.setAttribute("target", "_blank");
        theUrl.textContent = "Visit";

        // Append link and text to main div
        repoItem.appendChild(theUrl);
        repoItem.appendChild(span);
        reposData.appendChild(repoItem);
      });
    })
    .catch((error) => {
      // Show error using SweetAlert2
      Swal.fire({
        icon: "error",
        title: "Error",
        text: error.message,
      });
    });
}
