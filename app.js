let clickCount = 5;
let rand = Math.floor(Math.random() * 11);
function clickAction() {
  if (clickCount == 1) {
    Swal.fire({
      icon: "error",
      title: "Bad Luck !",
      text: "Your chances are over ! Refresh to try again !",
    });
  } else {
    let userInput = document.getElementById("inputLbl1").value;
    console.log(rand);
    clickCount--;
    console.log(clickCount);
    if (rand == userInput) {
      Swal.fire({
        title: "You are correct !",
        icon: "success",
        draggable: true,
      });
    } else if (rand > userInput) {
      Swal.fire({
        icon: "warning",
        title: clickCount + " chances left",
        text: "Your number is less than the correct answer !",
      });
    } else {
      Swal.fire({
        icon: "warning",
        title: clickCount + " chances left",
        text: "Your number is grater than the correct answer !",
      });
    }
  }
}
