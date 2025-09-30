$(document).ready(function () {
  $("#loginForm").submit(function (e) {
    e.preventDefault();

    const email = $("#email").val().trim();
    const password = $("#password").val();

    if (!email) {
      $("#message").html('<div class="alert alert-danger">Email is required.</div>');
      return;
    }

    if (!password) {
      $("#message").html('<div class="alert alert-danger">Password is required.</div>');
      return;
    }

    $.ajax({
      url: "php/login.php",
      method: "POST",
      data: { email: email, password: password },
      dataType: "json",
      success: function (response) {
        if (response.success) {
          $("#message").html('<div class="alert alert-success">Login successful! Redirecting...</div>');
          // Redirect after short delay
          setTimeout(() => {
            window.location.href = "profile.html"; // or your dashboard page
          }, 1500);
        } else {
          $("#message").html('<div class="alert alert-danger">' + response.message + "</div>");
        }
      },
      error: function () {
        $("#message").html('<div class="alert alert-danger">Error during login. Please try again.</div>');
      },
    });
  });
});
