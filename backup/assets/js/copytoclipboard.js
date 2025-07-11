function copy(copiedItemID, clickButtonID) {
  var cpText = '';
  var clipboard = new Clipboard('#' + clickButtonID, {
    text: function() {
      cpText = $('#' + copiedItemID).val();
      return cpText;
    }
  });

  clipboard.on('success', function(e) {
    $('#copiedValue').text(cpText);
    $('#copySuccess').modal('show');
  });

  clipboard.on('error', function(e) {
    $('#copyError').modal('show');
  });
}
