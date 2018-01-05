$(document).ready(function() {
  $("nav.navbar-mobile i").click(function() {
    var a = $("#mobileMenu").hasClass("show");
    if (a == true) {
      $("main").css("padding-top", "50px");
    } else {
      $("main").css("padding-top", "0px");
    }
  });
});
