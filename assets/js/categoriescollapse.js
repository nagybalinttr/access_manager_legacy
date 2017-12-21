$(document).ready(function() {
  $('.category-row-container').click(function(e) {
    if (e.target.tagName != 'I') {
      var coll = $(this).children().attr('data-target');
      if ($(coll).hasClass('show')) {
        $(coll).collapse('hide');
      } else {
        $(coll).collapse('show');
      }
    }
  });
});
