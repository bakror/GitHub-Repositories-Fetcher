# 🎯 GitHub Repositories Fetcher

A simple tool to fetch and display GitHub repositories for any username using **HTML, CSS, and JavaScript**.

---

## 🚀 Features
- Fetch GitHub repositories for a given username  
- Display repository name and a link to visit it  
- Handles errors (invalid username or no repositories)  
- User-friendly alerts using **SweetAlert2**  
- Uses **GitHub Personal Access Token** for API authentication  

---

## 🛠️ Tech Used
- HTML  
- CSS  
- JavaScript  
- SweetAlert2 (for alerts)  
- GitHub API (with token)

---

## ⚠️ Important
- This project requires a **GitHub Personal Access Token** to fetch private repositories and avoid rate limits.  
- Replace the token in the code with your own token for security:

```javascript
headers: {
  Authorization: `token YOUR_GITHUB_TOKEN_HERE`
}
```
## 🎮 Demo
Example screenshot:

<img src="https://raw.githubusercontent.com/bakror/GitHub-Repositories-Fetcher/refs/heads/main/imgs/image.png" width="300" alt="Screenshot">


---


⚙️ How To Use
Open `index.html` in your browser

Enter a GitHub username in the input field

Click Get Repos

View repositories with name and visit link


## 📂 Project Structure


```
📁Project
│-- index.html
├── 📁css
│   └─ style.css
├── 📁js
│   └─ main.js
├── 📁imgs
│   └─ image.png
└── README.md
```