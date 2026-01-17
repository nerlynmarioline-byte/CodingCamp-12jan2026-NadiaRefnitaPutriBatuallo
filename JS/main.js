// ===== FORM HANDLER =====
document.addEventListener("DOMContentLoaded", function () {
  const form = document.querySelector("form");
  const profileBox = document.querySelector(".profile-box");

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = form.querySelector("input[type='text']").value;
    const birth = form.querySelector("input[type='date']").value;
    const gender = form.querySelector("input[name='gender']:checked");
    const message = form.querySelector("textarea").value;

    if (!name || !birth || !gender || !message) {
      alert("Harap isi semua field!");
      return;
    }

    profileBox.innerHTML = `
      <p><strong>Profile Summary</strong></p>
      <p>Name: ${name}</p>
      <p>Birth Date: ${birth}</p>
      <p>Gender: ${gender.nextSibling.textContent.trim()}</p>
      <p>Message: ${message}</p>
      <p>Status: Open to Work</p>
      document.addEventListener("DOMContentLoaded", function () {
  const form = document.querySelector("form");
  const message = document.getElementById("successMessage");

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    message.style.display = "block";
    form.reset();
    });

    `;

    form.reset();
  });
});
