
let randomNumber;
let attempts;
const guessInput=document.getElementById("guessinput");
const checkBtn=document.getElementById("checkbtn");
const resetBtn=document.getElementById("resetbtn");
const message=document.getElementById("message");
const attemptsDisplay=document.getElementById("attempts");
function startGame(){
  randomNumber=Math.floor(Math.random()*100)+1;
  attempts=0;
  attemptsDisplay.textContent=attempts;
  message.textContent="";
  guessInput.value="";
  checkBtn.disabled=false;
}
checkBtn.addEventListener("click",function(){
     const userGuess = Number(guessInput.value);
  if(!userGuess || userGuess<1 ||userGuess>100 ){
    message.textContent = "⚠️ Please enter a valid number between 1 and 100!";
        message.style.color = "orange";
        return;
    }
    attempts++;
    attemptsDisplay.textContent=attempts;
    if(userGuess===randomNumber){
      message.textContent=`🎉Correct! The number was ${randomNumber}`;
     message.style.color = "green";
        checkBtn.disabled = true;
    }
else if(userGuess>randomNumber){
  message.textContent="📉 Too high! Try a smaller number.";
message.style.color = "red";
}
else{
  message.textContent="📈 Too low! Try a bigger number.";
message.style.color = "red";
}});
resetBtn.addEventListener("click", function () {
    randomNumber = Math.floor(Math.random() * 100) + 1;
    attempts = 0;
    attemptsDisplay.textContent = attempts;
    message.textContent = "";
    guessInput.value = "";
    checkBtn.disabled = false;
});
resetBtn.addEventListener("click", startGame);

startGame();
