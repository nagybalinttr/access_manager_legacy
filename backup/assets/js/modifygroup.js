$(document).ready(function() {
  $('.toggle').click(function() {
    var inputfield = $(this).parent().parent().parent().attr('data-inputid');
    var button = "div[data-inputid='"+inputfield+"'] .toggle";

    if ($(button).hasClass('off')) {
      $(inputfield).val('password');
    } else {
      $(inputfield).val('text');
    }
  });
});
