$(function(){
  const $form = $("#userForm");
  const $msg = $("#message");

  function showMessage(type, text){
    $msg.removeClass().addClass("message " + (type === "success" ? "success" : "error")).text(text).show();
    setTimeout(()=> $msg.fadeOut(), 4000);
  }

  function validateForm(data){
    // firstName, lastName
    if(!data.firstName || !data.lastName) return "First and Last name required.";
    if(!/^\d{10}$/.test(data.mobile)) return "Mobile must be 10 digits.";
    if(!/^\S+@\S+\.\S+$/.test(data.email)) return "Invalid email.";
    if(!/^[a-zA-Z0-9]{8}$/.test(data.loginId)) return "Login ID must be 8 alphanumeric chars.";
    if(!/(?=.*[A-Z])(?=.*[a-z])(?=.*\W).{6,}/.test(data.password)) return "Password must be 6+ chars, 1 uppercase, 1 lowercase, 1 special char.";
    return null;
  }

  $form.on("submit", function(e){
    e.preventDefault();

    const raw = $(this).serializeArray();
    const data = {};
    raw.forEach(field => {
      if(field.name.includes("address")){
        const key = field.name.match(/\[([^\]]+)\]/)[1];
        data.address = data.address || {};
        data.address[key] = field.value;
      } else {
        data[field.name] = field.value.trim();
      }
    });

    const vErr = validateForm(data);
    if(vErr){
      showMessage("error", vErr);
      return;
    }

    $.ajax({
      url: "/api/users",
      method: "POST",
      contentType: "application/json",
      data: JSON.stringify(data)
    })
    .done(function(res){
      showMessage("success", res.message || "Saved.");
      $form[0].reset();
    })
    .fail(function(xhr){
      const err = xhr && xhr.responseJSON && xhr.responseJSON.error ? xhr.responseJSON.error : "Server error.";
      showMessage("error", err);
    });
  });
});
