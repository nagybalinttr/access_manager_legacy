$(document).keydown(function(e) {
  if (e.keyCode == 37 || e.which == 37) { // left arrow
    $('#prew').click();
  } else if (e.keyCode == 39 || e.which == 39) { //right arrow
    $('#next').click();
  } else if (e.keyCode == 27 || e.which == 27) { //escape
    $('#close').click();
  }
});

function showImg(element) {
  var src = $(element).data('src');
  var next = $(element).data('next');
  var prew = $(element).data('prew');
  $('#imgShowFull').attr('src', src);
  $('#next').attr('data-next', next);
  $('#prew').attr('data-prew', prew);
  $('#imgShow').show();
}

function showImgChange(src) {
  var next = $("img[data-src='" + src + "']").data('next');
  var prew = $("img[data-src='" + src + "']").data('prew');
  $('#imgShowFull').attr('src', src);
  $('#next').attr('data-next', next);
  $('#prew').attr('data-prew', prew);
}

$('#close').click(function() {
  $('#imgShow').hide();
});

$('#next').click(function() {
  var src = $('#imgShowFull').attr('src');
  var next = $("img[data-src='" + src + "']").data('next');
  showImgChange(next);
});

$('#prew').click(function() {
  var src = $('#imgShowFull').attr('src');
  var prew = $("img[data-src='" + src + "']").data('prew');
  showImgChange(prew);
});
