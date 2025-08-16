document.addEventListener("DOMContentLoaded", () => {
  const input = document.getElementById("user-input");
  const checkBtn = document.getElementById("check-btn");
  const clearBtn = document.getElementById("clear-btn");
  const resultDiv = document.getElementById("results-div");

  const correctNumber = (number) => {
    resultDiv.innerHTML += `<p class="valid">Valid US number: ${number}</p>`;
  };

  const incorrectNumber = (number) => {
    resultDiv.innerHTML += `<p class="invalid">Invalid US number: ${number}</p>`;
  };

 const validator = () => {
  const number = input.value.trim();

  if (number === "") {
    alert("Please provide a phone number");
    return;
  }

  // Regex for valid US phone numbers
  const validPattern = /^(1\s?)?(\(\d{3}\)|\d{3})([\s-]?\d{3})([\s-]?\d{4})$/;

  if (validPattern.test(number)) {
    correctNumber(number);
  } else {
    incorrectNumber(number);
  }

  input.value = "";
};


  checkBtn.addEventListener("click", validator);

  clearBtn.addEventListener("click", () => {
    input.value = "";
    resultDiv.innerHTML = "";
  });
});
