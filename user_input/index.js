let username;

document.getElementById("subButton").onclick = function() {
    username = document.getElementById("daText").value;
    
    document.getElementById("myH1").textContent = `Hello, ${username}!`;
}