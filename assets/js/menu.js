$(document).ready(function() {
  $("nav.navbar-mobile i").click(function() {
    var a = $("#mobileMenu").hasClass("show");
    if (a == true) {
      $("main.home").css("padding-top", "50px");
    } else {
      $("main.home").css("padding-top", "0px");
    }
  });
});
