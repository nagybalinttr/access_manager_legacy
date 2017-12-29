function addform() {
  var d = new Date();
  var n = d.getTime();
  var pattern = /([ .*+-,:<>#?^$|(){}\[\]])/mg;
  var fieldName = document.getElementById("fieldname").value;
  var fieldType = '';
  var fieldIdentificator = fieldName.replace(pattern, "") + "-" + n;
  var notisset = true;
  var form = document.getElementById("newrow");
  var dfc = document.getElementById("dinamicform");
  var typeButton = document.getElementById("addpanel").getElementsByClassName("toggle off");
  var SwitchButton = '#'+fieldIdentificator;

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
        insertElement.innerHTML =
        '<div class="row">' +
          '<div class="col-sm-10">' +
            '<label for="' + fieldIdentificator + '-value-field">' +
            'Add meg "' + fieldName + '" nevű mező értékét!' +
            '</label>' +
          '</div>' +
          '<div class="col-sm-2">' +
            '<i class="fa fa-trash fa-2x" aria-hidden="true" onclick="this.parentNode.parentNode.removeChild(this.parentNode);" style="float: right;">' +
            '</i>' +
          '</div>' +
        '</div>' +
        '<div class="row" id="' + fieldIdentificator + '-container">' +
          '<div class="col-sm-10">' +
            '<input id="' + fieldIdentificator + '-name-field" class="form-control" name="field_name[]" value="' + fieldName + '" type="text" readonly style="display: none;" />' +
            '<input id="' + fieldIdentificator + '-type-field" class="form-control" name="field_type[]" value="' + fieldType + '" type="text" readonly style="display: none;" />' +
            '<div class="input-group">' +
              '<div id="' + fieldIdentificator + '-genBtn" class="input-group-addon" onclick="pwGenJS(\'' + fieldIdentificator + '-value-field\');">' +
                '<i class="fa fa-cog" aria-hidden="true"></i>' +
              '</div>' +
            '<input id="' + fieldIdentificator + '-value-field" class="form-control" name="field_value[]" type="' + fieldType + '" />' +
            '</div>' +
          '</div>' +
          '<div class="col-sm-2" style="text-align: right;" onclick="changeInputType(\'' + fieldIdentificator + '\');">' +
            '<input id="' + fieldIdentificator + '" type="checkbox" checked data-style="form-control type-switcher" data-toggle="toggle" data-on="<i class=\'fa fa-lock\' /></i> Jelszó" data-off="<i class=\'fa fa-pencil\' /></i> Szöveg" data-onstyle="success" data-offstyle="danger" />' +
          '</div>' +
        '</div>';
      } else {
        insertElement.innerHTML =
        '<div class="row">' +
          '<div class="col-sm-10">' +
            '<label for="' + fieldIdentificator + '-value-field">' +
            'Add meg "' + fieldName + '" nevű mező értékét!' +
            '</label>' +
          '</div>' +
          '<div class="col-sm-2">' +
            '<i class="fa fa-trash fa-2x" aria-hidden="true" onclick="this.parentNode.parentNode.removeChild(this.parentNode);" style="float: right;">' +
            '</i>' +
          '</div>' +
        '</div>' +
        '<div class="row" id="' + fieldIdentificator + '-container">' +
          '<div class="col-sm-10">' +
            '<input id="' + fieldIdentificator + '-name-field" class="form-control" name="field_name[]" value="' + fieldName + '" type="text" readonly style="display: none;" />' +
            '<input id="' + fieldIdentificator + '-type-field" class="form-control" name="field_type[]" value="' + fieldType + '" type="text" readonly style="display: none;" />' +
            '<div class="input-group">' +
              '<div id="' + fieldIdentificator + '-genBtn" class="input-group-addon" onclick="pwGenJS(\'' + fieldIdentificator + '-value-field\');" style="display: none;">' +
                '<i class="fa fa-cog" aria-hidden="true"></i>' +
                '</div>' +
                '<input id="' + fieldIdentificator + '-value-field" class="form-control" name="field_value[]" type="' + fieldType + '" />' +
            '</div>' +
          '</div>' +
          '<div class="col-sm-2" style="text-align: right;" onclick="changeInputType(\'' + fieldIdentificator + '\');">' +
            '<input id="' + fieldIdentificator + '" type="checkbox" data-style="form-control type-switcher" data-toggle="toggle" data-on="<i class=\'fa fa-lock\' /></i> Jelszó" data-off="<i class=\'fa fa-pencil\' /></i> Szöveg" data-onstyle="success" data-offstyle="danger" />' +
          '</div>' +
        '</div>';
      }

      dfc.appendChild(insertElement);

      form.style.display = "block";
      document.getElementById('fieldname').value = '';
      $(SwitchButton).bootstrapToggle();
    } else {
      alert('A megadott név már szerepel a listán!');
    }

  } else {
    alert('Minden mező kitöltése kötelező!');
  }
}

function changeInputType(id)
{
  var containerID = id + '-container';
  var inputTypeFieldID = id + '-type-field';
  var inputValueFieldID = id + '-value-field';
  var genBtnId = id + '-genBtn';
  var state = document.getElementById(containerID).getElementsByClassName("toggle off").length;

  if (state == 0) {
    document.getElementById(inputValueFieldID).setAttribute("type", "text");
    document.getElementById(genBtnId).style.display = "none";
    document.getElementById(inputTypeFieldID).value = "text";
  } else if(state == 1) {
    document.getElementById(inputValueFieldID).setAttribute("type", "password");
    document.getElementById(genBtnId).style.display = "block";
    document.getElementById(inputTypeFieldID).value = "password";
  }
}
