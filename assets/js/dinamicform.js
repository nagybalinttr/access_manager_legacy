function getDatajQuery() {
  var fieldName = $('#fieldname').val();
  var fieldType = '';
  var notisset = true;

  if ($('.toggle').hasClass('off')) {
    fieldType = 'text';
  } else {
    fieldType = 'password';
  }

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

      if (fieldType == 'password') {
        dFormContainer.append('<i class="fa fa-trash fa-2x" aria-hidden="true" onclick="this.parentNode.parentNode.removeChild(this.parentNode);" style="float: right;"></i><label for="field[]">Add meg "' + fieldName + '" nevű mező értékét!</label><input data-type="fieldname" id="field_name[]" class="form-control" name="field_name[]" value="' + fieldName + '" type="text" readonly style="display: none;" /><input id="field_type[]" class="form-control" name="field_type[]" value="' + fieldType + '" type="text" readonly style="display: none;" /><div class="input-group"><div class="input-group-addon" onclick="pwGenjQuery(\'' + fieldName + '\');"><i class="fa fa-cog" aria-hidden="true"></i></div><input id="field_value[]" class="form-control" name="field_value[]" type="' + fieldType + '" </div>');
      } else {
        dFormContainer.append('<div class="dinamicrow"><i class="fa fa-trash fa-2x" aria-hidden="true" onclick="$(this).parent().remove();" style="float: right;"></i><label for="field[]">Add meg "' + fieldName + '" nevű mező értékét!</label><input data-type="fieldname" id="field_name[]" class="form-control" name="field_name[]" value="' + fieldName + '" type="text" readonly style="display: none;" /><input id="field_type[]" class="form-control" name="field_type[]" value="' + fieldType + '" type="text" readonly style="display: none;" /><input id="field_value[]" class="form-control" name="field_value[]" type="' + fieldType + '" /></div>');
      }
    }
  } else {
    alert('Minden mezo kotelezeo'); //TODO
  }
}

function getDataJS() {
  var fieldName = document.getElementById("fieldname").value;
  var fieldType = '';
  var notisset = true;
  var form = document.getElementById("newrow");
  var dfc = document.getElementById("dinamicform");
  var typeButton = document.getElementsByClassName("toggle off");

  if (typeButton.length == 1) {
    fieldType = 'text';
  } else if (typeButton.length == 0) {
    fieldType = 'password';
  } else {
    alert('Hiba lépett fel!');
  }

  if (fieldName && fieldType) {
    var rows = document.querySelectorAll('[data-type]');
    Array.prototype.forEach.call(rows, function(row) {
      if (row.value.toLowerCase() !== fieldName.toLowerCase()) {
        notisset = true;
      } else {
        notisset = false;
      }
    });

    if (notisset) {
      var insertElement = document.createElement("div");
      insertElement.setAttribute("class", "dinamicrow");

      if (fieldType == 'password') {
        insertElement.innerHTML = '<i class="fa fa-trash fa-2x" aria-hidden="true" onclick="this.parentNode.parentNode.removeChild(this.parentNode);" style="float: right;"></i><label for="field[]">Add meg "' + fieldName + '" nevű mező értékét!</label><input data-type="fieldname" id="field_name[]" class="form-control" name="field_name[]" value="' + fieldName + '" type="text" readonly style="display: none;" /><input id="field_type[]" class="form-control" name="field_type[]" value="' + fieldType + '" type="text" readonly style="display: none;" /><div class="input-group"><div class="input-group-addon" onclick="pwGenJS(\'' + fieldName + '\');"><i class="fa fa-cog" aria-hidden="true"></i></div><input id="field_value[]" class="form-control" name="field_value[]" type="' + fieldType + '" data-name="' + fieldName + '" </div>';

        //TODO pw gen method átírása JS -re
      } else {
        insertElement.innerHTML = '<i class="fa fa-trash fa-2x" aria-hidden="true" onclick="this.parentNode.parentNode.removeChild(this.parentNode);" style="float: right;"></i><label for="field[]">Add meg "' + fieldName + '" nevű mező értékét!</label><input data-type="fieldname" id="field_name[]" class="form-control" name="field_name[]" value="' + fieldName + '" type="text" readonly style="display: none;" /><input id="field_type[]" class="form-control" name="field_type[]" value="' + fieldType + '" type="text" readonly style="display: none;" /><input id="field_value[]" class="form-control" name="field_value[]" type="' + fieldType + '" />';
      }


      dfc.appendChild(insertElement);
      form.style.display = "block";
      document.getElementById('fieldname').value = '';

    } else {
      alert('A megadott név már szerepel a listán!');
    }

  } else {
    alert('Minden mező kitöltése kötelező!');
  }
}

function pwGenjQuery(fieldName) {
  var chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890_?+!%/()=#$&|@".split("");
  var charsLength = chars.length;
  $('input').each(function() {
    if ($(this).data('name') === fieldName) {
      var pw = '';
      for (var i = 0; i < 15; i++) {
        var rand = Math.floor(Math.random() * charsLength);
        pw = pw.concat(chars[rand]);
      }
      $(this).attr('type', 'text');
      $(this).val(pw);
    };
  });
}

function pwGenJS(fieldName) {
    var chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890_?+!%/()=#$&|@".split(""); //TODO ajax segitsegevel olvasas config filebol
    var charsLength = chars.length;
    var rows = document.querySelectorAll('[data-name]');
    Array.prototype.forEach.call(rows, function(row) {
      if (row.value.toLowerCase() !== fieldName.toLowerCase()) {
        var pw = '';
        for (var i = 0; i < 15; i++) { //TODO ajax segitsegevel olvasas config filebol a jelszo hosszat
          var rand = Math.floor(Math.random() * charsLength);
          pw = pw.concat(chars[rand]);
        }
        row.value = pw;
        row.setAttribute('type', 'text');
      }
    });
}
