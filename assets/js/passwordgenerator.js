var pwString = null;
var pwLength = null;

$.ajax("?page=api&method=pwdata")
  .done(function(data) {
    var obj = $.parseJSON(data);
    pwString = String(obj.string);
    pwLength = parseInt(obj.lenght);
  })
  .fail(function() {
    //alert( "error" );
  })
  .always(function() {
    //alert( "complete" );
  });

function pwGenjQuery(id) {
  var chars = pwString;
  var charsLength = chars.length;
  var pw = '';
  for (var i = 0; i < pwLength; i++) {
    var rand = Math.floor(Math.random() * charsLength);
    pw = pw.concat(chars[rand]);
  }
  id = '#' + id;
  $(id).attr('type', 'text');
  $(id).val(pw);
}

function pwGenJS(id) {
  var item = document.getElementById(id);
  var chars = pwString;
  var charsLength = chars.length;
  var pw = '';
  for (var i = 0; i < pwLength; i++) {
    var rand = Math.floor(Math.random() * charsLength);
    pw = pw.concat(chars[rand]);
  }
  item.value = pw;
  item.setAttribute('type', 'text');
  return false;
}
