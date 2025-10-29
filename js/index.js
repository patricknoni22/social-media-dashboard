let myMode = document.querySelector("#mode");

if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    // console.log('User prefers dark mode 🌙');
    myMode.textContent = "Dark mode ";

} else {
    // console.log('User prefers light mode ☀️');
    myMode.textContent = "Light mode ";
}