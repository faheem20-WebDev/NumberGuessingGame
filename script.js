 var secretNumber = Math.floor(Math.random() * 10) + 1;
    var attempts = 3;

    function checkGuess() {
      var userGuess = document.getElementById("guessInput").value;
      var message = document.getElementById("message");
      var attemptsText = document.getElementById("attempts");

      if (userGuess === "") {
        alert("Please enter a number!");
        return;
      }
      else if (userGuess < 1 || userGuess > 10) {
        alert("Please enter a number between 1 and 10!");
        return;
      }
        userGuess = Number(userGuess);
    attempts--;
      if (userGuess == secretNumber) {
        message.style.color = "green";
        message.innerHTML = "🎉 Correct! You guessed the number.";
        attemptsText.innerHTML = "Attempts: " + attempts;
      } else if (userGuess > secretNumber) {
        message.style.color = "red";
        message.innerHTML = "Too high! Try again.";
        attemptsText.innerHTML = "Attempts: " + attempts;
      } else {
        message.style.color = "red";
        message.innerHTML = "Too low! Try again.";
        attemptsText.innerHTML = "Attempts: " + attempts;
      }
      if (attempts <= 0 && userGuess != secretNumber) {
          message.style.color = "red";    
          message.innerHTML = "Game Over! The number was " + secretNumber + ".";
          attemptsText.innerHTML = "Attempts: 0";
        }
        
    }