const searchBtn = document.getElementById("search");
const profileDiv = document.getElementById("profile");

searchBtn.onclick = async () => {
  const username = document.getElementById("username").value;

  if (!username) {
    profileDiv.innerHTML = "Enter username!";
    return;
  }

  try {
    const res = await fetch(`https://api.github.com/users/${username}`);
    const data = await res.json();

    if (data.message === "Not Found") {
      profileDiv.innerHTML = "User not found!";
      return;
    }

    profileDiv.innerHTML = `
      <img src="${data.avatar_url}">
      <h2>${data.name || data.login}</h2>
      <p>${data.bio || "No bio"}</p>
      <p>Repos: ${data.public_repos}</p>
      <p>Followers: ${data.followers}</p>
      <p>Following: ${data.following}</p>
      <a href="${data.html_url}" target="_blank">View Profile</a>
    `;
  } catch (error) {
    profileDiv.innerHTML = "Error fetching data";
  }
};
