const viewButton = document.getElementById("view-button")
const ourImage = document.getElementById("images")
const imageScreen = document.getElementById("imageFolder")

viewButton.addEventListener("click", openImage);
function openImage(){
  imageScreen.classList.remove("active")
  ourImage.classList.add("active")
}