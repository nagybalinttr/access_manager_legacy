function visiblePwjQuery(id)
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

function visiblePwJS(id)
{
  var item = document.getElementById(id);
  var itemIcon = document.getElementById("container_" + id).getElementsByTagName("i")[0];
  var itemStatus = item.getAttribute("type");

  if (itemStatus == 'password') {
    item.setAttribute('type', 'text');
    itemIcon.setAttribute("class", "fa fa-eye-slash");
  } else {
    item.setAttribute('type', 'password');
    itemIcon.setAttribute('class', 'fa fa-eye');
  }
}
