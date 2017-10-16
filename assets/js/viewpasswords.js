function visiblePw(id)
{
  var item = $('#' + id);
  var itemIcon = $('#container_' + id + ' > div > div > i');
  var itemStatus = item.attr('type');

  if (itemStatus == 'password') {
    item.attr('type', 'text');
    itemIcon.attr('class', 'fa fa-eye-slash');
  } else {
    item.attr('type', 'password');
    itemIcon.attr('class', 'fa fa-eye');
  }
}
