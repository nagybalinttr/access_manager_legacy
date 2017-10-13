function getdata() {
  var fieldName = $('#fieldname').val();
  var fieldType = $('#fieldtype').val();
  var db = 0;
  var notisset = true;

  if (fieldName != '' && fieldType != null) {
    $('#newrow > div > input[data-type=fieldname]').each(function() {
      if ($(this).val().toLowerCase() != fieldName.toLowerCase()) {
        notisset = true;
      } else {
        notisset = false;
        alert('A megadott név már szerepel!'); //TODO
      }
    });

    if (notisset) {
      db = $('#newrow > div > div > input[data-type=fieldname]').length;
      $('#newrow > div > div.form-group').append('<label for="field_' + db + '">Add meg "' + fieldName + '" nevű mező értékét!</label>');
      $('#newrow > div > div.form-group').append('<input data-type="fieldname" id="field_' + db + '" class="form-control" name="field_' + db + '_name" value="' + fieldName + '" type="text" readonly style="display: none;" />');
      $('#newrow > div > div.form-group').append('<input id="field_' + db + '" class="form-control" name="field_' + db + '_type" value="' + fieldType + '" type="text" readonly style="display: none;" />');
      $('#newrow > div > div.form-group').append('<input id="field_' + db + '" class="form-control" name="field_' + db + '_value" type="' + fieldType + '" />');
    }
  } else {
    alert('Minden mezo kotelezeo'); //TODO
  }
}
