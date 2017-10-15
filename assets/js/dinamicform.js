function getdata() {
  var fieldName = $('#fieldname').val();
  var fieldType = $('#fieldtype').val();
  var db = 0;
  var notisset = true;

  if (fieldName != '' && fieldType != null) {
    $('#newrow > div > div > div > input[data-type=fieldname]').each(function() {
      if ($(this).val().toLowerCase() != fieldName.toLowerCase()) {
        notisset = true;
      } else {
        notisset = false;
        alert('A megadott név már szerepel!'); //TODO
      }
    });

    if (notisset) {
      $('form#newrow').css('display', 'block');
      $('#fieldname').val('');
      var dFormContainer = $('#newrow > div > div#dinamicform');
      db = $('#newrow > div > div > div > input[data-type=fieldname]').length;

      dFormContainer.append('<div class="dinamicrow"><i class="fa fa-trash fa-2x" aria-hidden="true" onclick="$(this).parent().remove();" style="float: right;"></i><label for="field[]">Add meg "' + fieldName + '" nevű mező értékét!</label><input data-type="fieldname" id="field_name[]" class="form-control" name="field_name[]" value="' + fieldName + '" type="text" readonly style="display: none;" /><input id="field_type[]" class="form-control" name="field_type[]" value="' + fieldType + '" type="text" readonly style="display: none;" /><input id="field_value[]" class="form-control" name="field_value[]" type="' + fieldType + '" /></div>');
    }
  } else {
    alert('Minden mezo kotelezeo'); //TODO
  }
}
