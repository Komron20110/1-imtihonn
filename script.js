document.addEventListener("DOMContentLoaded", () => {

let username = localStorage.getItem("username");
let password = localStorage.getItem("password");


if (username && password) {
document.querySelector(".auth").innerHTML = `
<b>${username}</b>
<button id="signout" class="btn btn-outline-danger">Sign Out</button>
`;


document.querySelector("#signout").addEventListener("click" , ()=>{
localStorage.clear();
window.location.href = "index.html";
});
}




});
