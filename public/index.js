document.getElementById("registrationForm").addEventListener("submit", async function(event) {
  event.preventDefault();

  // Collect form values
  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let password = document.getElementById("password").value.trim();
  let gender = document.querySelector('input[name="gender"]:checked');

  // === Validation ===
  if (!name || !email || !password || !gender) {
    alert("⚠️ Please fill out all fields.");
    return;
  }

  let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!email.match(emailPattern)) {
    alert("⚠️ Please enter a valid email.");
    return;
  }

  if (password.length < 6) {
    alert("⚠️ Password must be at least 6 characters.");
    return;
  }

  // === Send data to backend ===
  try {
    let response = await fetch("http://localhost:3000/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ 
        name, 
        email, 
        password, 
        gender: gender.value 
      })
    });

    let result = await response.text();
    alert(result);
    document.getElementById("regForm").reset();
  } catch (error) {
    console.error("Error:", error);
    //alert("Failed to connect to server");
  }
});
