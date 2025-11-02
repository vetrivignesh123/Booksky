//select popup box
//popup overlay
//buuton
var popupoverlay = document.querySelector(".popup-overlay");
var popupbox = document.querySelector(".popup-box");
var addpopupbutton = document.getElementById("add-popup-button");

addpopupbutton.addEventListener("click", function () {
  popupoverlay.style.display = "block";
  popupbox.style.display = "block";
});
//select cancel button
var cancelpopup = document.getElementById("cancel-popup");

cancelpopup.addEventListener("click", function (event) {
  event.preventDefault();
  popupoverlay.style.display = "none";
  popupbox.style.display = "none";
});
//select container, add book ,book tittle,book authour input,book description
var container = document.querySelector(".container");
var addbook = document.getElementById("add-book");
var booktittle = document.getElementById("book-tittle-input");
var bookauthour = document.getElementById("book-authour-input");
var bookdescription = document.getElementById("book-description-input");
addbook.addEventListener("click", function (event) {
  event.preventDefault();
  var div = document.createElement("div");
  div.setAttribute("class", "book-container");
  div.innerHTML = `<h2>${booktittle.value}</h2>
  <h5>${bookauthour.value}</h5>
        <p>
          ${bookdescription.value}
        </p>
        <button onclick="deletebook(event)">Delete</button>`;
  container.append(div);
  popupoverlay.style.display = "none";
  popupbox.style.display = "none";
});
function deletebook(event) {
  event.target.parentElement.remove();
}
