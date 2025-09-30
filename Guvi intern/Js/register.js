$(document).ready(function () {
  // Function to validate email format
  function validateEmail(email) {
    const regex = /^\S+@\S+\.\S+$/;
    return regex.test(email);
  }

  // Password strength check (minimum 6 chars)
  function checkPasswordStrength(password) {
    return password.length >= 6;
  }

  // Show/Hide password toggle button
  $("#password").after(
    '<button type="button" id="togglePass" class="btn btn-sm btn-outline-light mt-1">Show</button>'
  );

  $("#togglePass").on("click", function () {
    const passField = $("#password");
    const type = passField.attr("type") === "password" ? "text" : "password";
    passField.attr("type", type);
    $(this).text(type === "password" ? "Show" : "Hide");
  });

  // Form submission with validation
  $("#registerForm").submit(function (e) {
    e.preventDefault();
    $("#message").empty();

    const formData = {
      fullName: $("#fullName").val().trim(),
      email: $("#email").val().trim(),
      password: $("#password").val(),
      age: $("#age").val(),
      dob: $("#dob").val(),
      contact: $("#contact").val().trim(),
    };

    // Validations
    if (formData.fullName.length < 3) {
      $("#message").html('<div class="alert alert-danger">Full name must be at least 3 characters.</div>');
      return;
    }
    if (!validateEmail(formData.email)) {
      $("#message").html('<div class="alert alert-danger">Invalid email format.</div>');
      return;
    }
    if (!checkPasswordStrength(formData.password)) {
      $("#message").html('<div class="alert alert-danger">Password must be at least 6 characters.</div>');
      return;
    }
    if (formData.age < 1 || formData.age > 150) {
      $("#message").html('<div class="alert alert-danger">Age must be between 1 and 150.</div>');
      return;
    }
    if (!formData.dob) {
      $("#message").html('<div class="alert alert-danger">Please select a valid Date of Birth.</div>');
      return;
    }
    if (formData.contact.length < 7) {
      $("#message").html('<div class="alert alert-danger">Contact number must be valid.</div>');
      return;
    }

    // Send AJAX POST request to backend
    $.ajax({
      url: "php/register.php",
      method: "POST",
      data: formData,
      dataType: "json",
      success: function (response) {
        if (response.success) {
          $("#message").html('<div class="alert alert-success">Registration successful!</div>');
          $("#registerForm")[0].reset();
          $("#togglePass").text("Show");
          $("#password").attr("type", "password");
        } else {
          $("#message").html('<div class="alert alert-danger">' + response.message + "</div>");
        }
      },
      error: function () {
        $("#message").html('<div class="alert alert-danger">An error occurred. Please try again.</div>');
      },
    });
  });
});
