const userContainer = document.getElementById("users");
const postContainer = document.getElementById("posts");

async function loadUsers(){

    const response = await fetch("https://jsonplaceholder.typicode.com/users");

    const users = await response.json();

    userContainer.innerHTML = "";

    users.forEach(user => {

        const card = document.createElement("div");

        card.className = "user-card";

        card.innerHTML = `
        <h3>${user.name}</h3>
        <p>${user.email}</p>
        <p>${user.company.name}</p>
        `;

        card.onclick = () => loadPosts(user.id);

        userContainer.appendChild(card);
    });
}

async function loadPosts(userId){

    const response = await fetch(`https://jsonplaceholder.typicode.com/posts?userId=${userId}`);

    const posts = await response.json();

    postContainer.innerHTML = "";

    posts.forEach(post => {

        const postDiv = document.createElement("div");

        postDiv.className = "post";

        postDiv.innerHTML = `
        <h4>${post.title}</h4>
        <p>${post.body}</p>
        `;

        postContainer.appendChild(postDiv);
    });
}