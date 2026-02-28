// const
const Page1 = document.getElementById("page-1");
const Page2 = document.getElementById("page-2");
const Page3 = document.getElementById("page-3");
const Page4 = document.getElementById("page-4");
const Page5 = document.getElementById("page-5");

let pageText = document.getElementById("slide");

const section = document.getElementById("main-section");

const arrowLeft = document.getElementById("left-arrow");
const arrowRight = document.getElementById("right-arrow");
// Page-images quick acsess
const pageImages = {
    page1: "images/img-1.jpg",
    page2: "images/img-2.jpg",
    page3: "images/img-3.jpg",
    page4: "images/img-4.jpg",
    page5: "images/img-5.jpg"
};
// PAGES
const pages = {
    page1: Page1,
    page2: Page2,
    page3: Page3,
    page4: Page4,
    page5: Page5
};
pages.page1.classList.add("active");
// arrows page-changes
let currentPage = 1;
arrowRight.addEventListener("click", function(e){
    e.preventDefault();
    pages["page" + currentPage].classList.remove("active");
    currentPage++;
    if(currentPage == 6){
        currentPage = 1;
    }
    section.style.backgroundImage = `url(${pageImages["page" + currentPage]})`;
    pageText.textContent = "0" + currentPage;

    pages["page" + currentPage].classList.add("active");
});
arrowLeft.addEventListener("click", function(e){
    e.preventDefault();
    pages["page" + currentPage].classList.remove("active");
    currentPage--;
    if(currentPage == 0){
        currentPage = 5;
    }   
    section.style.backgroundImage = `url(${pageImages["page" + currentPage]})`;
    pageText.textContent = "0" + currentPage; 
    pages["page" + currentPage].classList.add("active");
});


function setPage(Page){
    pages["page" + currentPage].classList.remove("active");
    currentPage = Page;
    section.style.backgroundImage = `url(${pageImages["page" + Page]})`;
    pageText.textContent = "0" + Page;
    pages["page" + currentPage].classList.add("active");
}

Page1.addEventListener("click", () => setPage(1));
Page2.addEventListener("click", () => setPage(2));
Page3.addEventListener("click", () => setPage(3));
Page4.addEventListener("click", () => setPage(4));
Page5.addEventListener("click", () => setPage(5));


AOS.init({
    duration: 1400, once: false, offset: 0 
});