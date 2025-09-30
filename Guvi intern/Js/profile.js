$(document).ready(function () {
  // Populate form fields with user data from backend
  $.ajax({
    url: "php/profile.php",
    method: "GET",
    dataType: "json",
    success: function (response) {
      if (response.success) {
        const user = response.data;
        $("#fullName").val(user.full_name);
        $("#email").val(user.email);
        $("#age").val(user.age);
        $("#dob").val(user.dob);
        $("#contact").val(user.contact);
      } else {
        $("#message").html('<div class="alert alert-danger">' + response.message + '</div>');
      }
    },
    error: function () {
      $("#message").html('<div class="alert alert-danger">Error fetching profile data.</div>');
    },
  });

  // Handle profile form submission to update data
  $("#editProfileForm").submit(function (e) {
    e.preventDefault();
    $("#message").empty();

    const formData = {
      fullName: $("#fullName").val().trim(),
      age: $("#age").val(),
      dob: $("#dob").val(),
      contact: $("#contact").val().trim()
    };

    $.ajax({
      url: "php/update_profile.php",
      method: "POST",
      data: formData,
      dataType: "json",
      success: function (response) {
        if (response.success) {
          $("#message").html('<div class="alert alert-success">' + response.message + '</div>');
        } else {
          $("#message").html('<div class="alert alert-danger">' + response.message + '</div>');
        }
      },
      error: function () {
        $("#message").html('<div class="alert alert-danger">Error updating profile.</div>');
      },
    });
  });

  // Logout button click
  $("#logoutBtn").click(function () {
    $.ajax({
      url: "php/logout.php",
      method: "POST",
      success: function () {
        window.location.href = "login.html";
      },
      error: function () {
        alert("Logout failed, please try again.");
      },
    });
  });
});
