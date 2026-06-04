
function searchGame() {

    // ياخد الكلام المكتوب في مربع البحث
    let input =
    document.getElementById("searchInput")
    .value
    .toLowerCase();

    // يجيب كل كروت الألعاب
    let games =
    document.getElementsByClassName("game-card");

    // يلف على كل لعبة
    for (let i = 0; i < games.length; i++) {

        // يجيب اسم اللعبة
        let gameName =
        games[i].innerText.toLowerCase();

        // هل اسم اللعبة يحتوي على الكلمة المكتوبة؟
        if (gameName.includes(input)) {

            // يظهر اللعبة
            games[i].style.display = "block";

        } else {

            // يخفي اللعبة
            games[i].style.display = "none";
        }
    }
}


let darkBtn = document.getElementById("dark-btn");


// لما المستخدم يدوس الزرار
darkBtn.onclick = function () {

  document.body.classList.toggle("dark");

  
  // حفظ الوضع
  if(document.body.classList.contains("dark")){

    localStorage.setItem("mode", "dark");

  }else{

    localStorage.setItem("mode", "light");

  }

}


// لما الصفحة تفتح
if(localStorage.getItem("mode") === "dark"){

  document.body.classList.add("dark");

}



let games = document.querySelectorAll(".game-card");

let gamesPerPage = 14;

let pagesContainer = document.getElementById("pages");


// تغيير الصفحة
function showPage(page){

  let start = (page - 1) * gamesPerPage;

  let end = start + gamesPerPage;


  // اخفاء كل الألعاب
  games.forEach((game) => {

    game.style.display = "none";

  });


  // اظهار ألعاب الصفحة الحالية
  for(let i = start; i < end; i++){

    if(games[i]){

      games[i].style.display = "block";

    }

  }

}


// حساب عدد الصفحات
let totalPages = Math.ceil(games.length / gamesPerPage);


// إنشاء أزرار الصفحات تلقائي
for(let i = 1; i <= totalPages; i++){

  let btn = document.createElement("button");

  btn.innerText = i;

  btn.onclick = function(){

    showPage(i);

  };

  pagesContainer.appendChild(btn);

}


// أول صفحة تظهر تلقائي
showPage(1);
