
function myFunction() {
  var x = document.getElementById("myNavbar");
  if (x.className === "header__navbar") {
    x.className += " responsive";
  } else {
    x.className = "header__navbar";
  }
}