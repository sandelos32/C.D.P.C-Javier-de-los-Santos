const likeBtn = document.getElementById("likeBtn");
const heartIcon = document.getElementById("heartIcon");
const likeCount = document.getElementById("likeCount");
const likeStatus = document.getElementById("likeStatus");

let liked = false;
let count = 0;

likeBtn.addEventListener("click", () => {
  liked = !liked;

  if (liked) {
    count += 1;
    heartIcon.textContent = "♥";
    likeStatus.textContent = "Te gusta";
  } else {
    count -= 1;
    heartIcon.textContent = "♡";
    likeStatus.textContent = "Ya no te gusta";
  }

  likeBtn.classList.toggle("liked", liked);
  likeBtn.setAttribute("aria-pressed", String(liked));
  likeCount.textContent = count;
});

//Hecho por Jesus Benitez y Javier de los Santos