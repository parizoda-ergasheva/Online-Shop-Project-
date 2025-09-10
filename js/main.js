let categories_list = document.querySelector(".categories_list")
let text = document.querySelector(".categories_list ul li a")
let reklama_block = document.querySelector(".reklama_block")


function toggleCollection(){
    categories_list.classList.toggle("toggleCollection")
    text.classList.toggle("textCollepse")
    reklama_block.classList.toggle("toggleWidth")
}

var swiper = new Swiper(".mySwiper", {
    spaceBetween: 30,
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
  });


  // countdown
  const countdown = () => {
    const countDate = new Date("december 31, 2023 00:00:00").getTime();
    const now = new Date().getTime();
    const gap = countDate - now;

    const second = 1000;
    const minute = second * 60;
    const hour = minute * 60;
    const day = hour * 24;

    //
    const textDay = Math.floor(gap / day);
    const textHour = Math.floor((gap % day) / hour);
    const textMinute = Math.floor((gap %hour) / minute);
    const textSecond = Math.floor((gap % minute) / second);

    document.querySelector(".day").innerHTML = textDay;
    document.querySelector(".hour").innerHTML = textHour;
    document.querySelector(".minute").innerHTML = textMinute;
    document.querySelector(".second").innerHTML = textSecond;


}
setInterval(countdown, 1000);