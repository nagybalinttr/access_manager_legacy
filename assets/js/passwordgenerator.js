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

function pwGenjQuery(fieldName) {
  var chars = pwString;
  var charsLength = chars.length;
  $('input').each(function() {
    if ($(this).data('name') === fieldName) {
      var pw = '';
      for (var i = 0; i < pwLength; i++) {
        var rand = Math.floor(Math.random() * charsLength);
        pw = pw.concat(chars[rand]);
      }
      $(this).attr('type', 'text');
      $(this).val(pw);
    };
  });
}

function pwGenJS(fieldName) {
  var chars = pwString;
  var charsLength = chars.length;
  var rows = document.querySelectorAll('[data-name]');
  Array.prototype.forEach.call(rows, function(row) {
    if (row.getAttribute('data-name') === fieldName && row.value.toLowerCase() !== fieldName.toLowerCase()) {
      var pw = '';
      for (var i = 0; i < pwLength; i++) {
        var rand = Math.floor(Math.random() * charsLength);
        pw = pw.concat(chars[rand]);
      }
      row.value = pw;
      row.setAttribute('type', 'text');
    }
  });
}
