console.log("script loaded");
const search = document.getElementById("search");
const cards = document.querySelectorAll(".card");
search.addEventListener("keyup", function () {
    let value = search.value.toLowerCase();
    cards.forEach(card => {
        let category = card.className.toLowerCase();
        if (category.includes(value) || value === "") {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
});
function filterImages(category, btn) {
    cards.forEach(card => {
        if (category === "all") {
            card.style.display = "block";
        }
        else if (card.classList.contains(category)) {
            card.style.display = "block";
        }
        else {
            card.style.display = "none";
        }
    });
    document.querySelectorAll(".buttons button").forEach(button => {
        button.classList.remove("active");
    });
    btn.classList.add("active");
}
let favorites = JSON.parse(localStorage.getItem("favorites")) || [];
const favButtons = document.querySelectorAll(".overlay button");

favButtons.forEach(btn => {
    btn.addEventListener("click", function(e){
        e.stopPropagation();
        const card = this.closest(".card");
        const img = card.querySelector("img").src;
        if(favorites.includes(img)){
            favorites = favorites.filter(i => i !== img);
            card.dataset.fav="false";
            this.innerHTML="❤";
            this.style.background="white";
            this.style.color="black";
        }else{
            favorites.push(img);
            card.dataset.fav="true";
            this.innerHTML="❤️";
            this.style.background="red";
            this.style.color="white";
        }
        localStorage.setItem("favorites",JSON.stringify(favorites));
    });
});
const mode = document.getElementById("mode");
mode.addEventListener("change", () => {
    document.body.classList.toggle("light");
});
const images = document.querySelectorAll(".card img");
const lightbox = document.createElement("div");
lightbox.id = "lightbox";
lightbox.innerHTML = `
    <span id="close">&times;</span>
    <img id="lightbox-img">
`;
document.body.appendChild(lightbox);
const lightboxImg = document.getElementById("lightbox-img");
const close = document.getElementById("close");
let current = 0;
images.forEach((img, index) => {
    img.addEventListener("click", () => {
        current = index;
        lightbox.style.display = "flex";
        lightboxImg.src = img.src;
    });
});
close.onclick = () => {
    lightbox.style.display = "none";
};
lightbox.onclick = function (e) {
    if (e.target == lightbox) {
        lightbox.style.display = "none";
    }
};
document.addEventListener("keydown", function (e) {
    if (lightbox.style.display === "flex") {
        if (e.key === "Escape") {
            lightbox.style.display = "none";
        }
        if (e.key === "ArrowRight") {
            current++;
            if (current >= images.length)
                current = 0;
            lightboxImg.src = images[current].src;
        }
        if (e.key === "ArrowLeft") {
            current--;
            if (current < 0)
                current = images.length - 1;
            lightboxImg.src = images[current].src;
        }
    }
});
// Sidebar Menu
function hideAllPages() {
    document.getElementById("gallery").style.display = "none";
    document.getElementById("collectionsPanel").style.display = "none";
    document.getElementById("downloadsPanel").style.display = "none";
}
const menuItems = document.querySelectorAll("#menu li");
menuItems.forEach(item => {
    item.addEventListener("click", function () {
        menuItems.forEach(li => li.classList.remove("active"));
        this.classList.add("active");
        let page = this.dataset.page;
        const gallery=document.getElementById("gallery");
const collections=document.getElementById("collectionsPanel");
const downloads=document.getElementById("downloadsPanel");
hideAllPages();
switch(page){
case "home":
    gallery.style.display = "grid";
    cards.forEach(card=>{
        card.style.display = "block";
    });
    break;
case "trending":
    gallery.style.display = "grid";
    cards.forEach(card=>{
        card.style.display =
            card.classList.contains("nature") ? "block" : "none";
    });
    break;
case "favorites":
    gallery.style.display = "grid";
    let fav = JSON.parse(localStorage.getItem("favorites")) || [];
    cards.forEach(card=>{
        let img = card.querySelector("img").src;
        card.style.display = fav.includes(img) ? "block" : "none";
    });
    break;
case "collections":
    collections.style.display = "block";
    break;
case "downloads":
    downloads.style.display = "block";
    showDownloads();
    break;
}
});
});
function showDownloads(){
    const gallery=document.getElementById("downloadGallery");
    gallery.innerHTML="";
    let saved=JSON.parse(localStorage.getItem("downloads"))||[];
    saved.forEach((img,index)=>{
        gallery.innerHTML+=`
        <div class="download-card">
            <img src="${img}">
            <button onclick="deleteDownload(${index})">
                🗑 Delete
            </button>
        </div>
        `;
    });
}
function deleteDownload(index){
    let saved=JSON.parse(localStorage.getItem("downloads"))||[];
    saved.splice(index,1);
    localStorage.setItem("downloads",JSON.stringify(saved));
    showDownloads();
}
window.onload = function(){
    let favorites = JSON.parse(localStorage.getItem("favorites")) || [];
    cards.forEach(card=>{
        let img = card.querySelector("img").src;
        if(favorites.includes(img)){
            card.dataset.fav="true";
            let btn = card.querySelector(".overlay button");
            btn.innerHTML="❤️";
            btn.style.background="red";
            btn.style.color="white";
        }
    });
}
let downloads = JSON.parse(localStorage.getItem("downloads")) || [];
document.querySelectorAll(".download-btn").forEach(btn=>{
    btn.addEventListener("click",function(){
        let img=this.href;
        if(!downloads.includes(img)){
            downloads.push(img);
            localStorage.setItem("downloads",JSON.stringify(downloads));
        }
    });
});
const themeSwitch = document.getElementById("themeSwitch");

if (themeSwitch) {
    themeSwitch.addEventListener("change", function () {
        document.body.classList.toggle("light");
    });
}
function showCollection(type){
    // Hide collections panel
    document.getElementById("collectionsPanel").style.display = "none";
    // Show gallery
    document.getElementById("gallery").style.display = "grid";
    // Filter images
    cards.forEach(card=>{
        if(card.classList.contains(type)){
            card.style.display="block";
        }
        else{
            card.style.display="none";
        }
    });
}
