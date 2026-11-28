console.log("hello world");

var questions= document.querySelectorAll(".Questions");
var resultBox= document.getElementById("result");
var answerButtons= document.querySelectorAll(".answer");
var resultTitle= document.getElementById("resultTitle");
var video= document.getElementById("resultVideo");
let current=0;
let score=0;
let tags=[];



   for(var i=0; i<answerButtons.length;i++){

   answerButtons[i].addEventListener("click",handleClick);

   }
   function handleClick(){
      score= score+ Number(this.dataset.score);

        if(this.dataset.tag){
        tags.push(this.dataset.tag);
        }   
        questions[current].classList.remove("active");
        current++;

        if(current<questions.length){
            questions[current].classList.add("active");     
        }
        else{
            showResult();
        }
}
  
function showResult(){
    
    let src;
    let title;

        if(tags.includes("bondhu")|| tags.includes("joss")&& tags.includes("2") && score>=24){
    src= "Best.mp4"
    title= "Love you twin😭";
        }
else if((tags.includes("0")||tags.includes("2")|| tags.includes("Real"))&& score<24&& score>=20){
src= "Bro.mp4";
title="Let's get married👅🥀";
}
else{
src= "Shinji birthday.mp4";
title="I’d get you a gift, but you already have me🫣(,,>﹏<,,)👉👈 "
}

resultTitle.textContent= title;
video.src= src;
resultBox.classList.add("show");
video.play();


}




