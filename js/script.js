const colors = document.querySelectorAll(".color");
const phone = document.getElementById("phone");

colors.forEach(color => {

  color.addEventListener("click", () => {

    colors.forEach(btn => {
      btn.classList.remove("active");
    });

    color.classList.add("active");

    const image = color.getAttribute("data-image");

    phone.src = image;
  });

});

const revealElements = document.querySelectorAll(".reveal");

function revealOnScroll(){

  const windowHeight = window.innerHeight;

  revealElements.forEach(element => {

    const position =
      element.getBoundingClientRect().top;

    if(position < windowHeight - 100){
      element.classList.add("active");
    }

  });

}

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();