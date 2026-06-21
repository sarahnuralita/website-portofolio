document.getElementById("newsletterForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let phone = document.getElementById("phone").value.trim();
  let topic = document.getElementById("topic").value;
  let frequency = document.getElementById("frequency").value;

  let nameError = document.getElementById("nameError");
  let emailError = document.getElementById("emailError");
  let phoneError = document.getElementById("phoneError");
  let topicError = document.getElementById("topicError");
  let freqError = document.getElementById("freqError");

  nameError.innerText = "";
  emailError.innerText = "";
  phoneError.innerText = "";
  topicError.innerText = "";
  freqError.innerText = "";

  let isValid = true;

  if (name.length < 3) {
    nameError.innerText = "Name must be at least 3 characters.";
    isValid = false;
  }

  if (!email.includes("@") || !email.includes(".")) {
    emailError.innerText = "Email must contain '@' and '.'";
    isValid = false;
  }

  if (isNaN(phone) || phone.length < 10 || phone === "") {
    phoneError.innerText = "Phone must be numeric & at least 10 digits.";
    isValid = false;
  }

  if (topic === "") {
    topicError.innerText = "Please select a topic.";
    isValid = false;
  }

  if (frequency === "") {
    freqError.innerText = "Please select update frequency.";
    isValid = false;
  }

  if (isValid) {
    alert("Successfully subscribed!");
    this.reset();
  }
});



