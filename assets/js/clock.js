$(document).ready(function() {
  var LeftTimeInSecond = null;
  $.ajax("?page=api&method=sessionend")
    .done(function(data) {
      if (data != 'false') {
        LeftTimeInSecond = parseInt(data);

        setTimeout(function() {
          location.reload();
        }, parseInt(data) * 1000);

        setInterval(function() {
          var separator = ' ';
          if (LeftTimeInSecond % 2 == 0) separator = ':';
          var hours = Math.floor(LeftTimeInSecond / 3600);
          var minutes = (Math.floor(LeftTimeInSecond / 60)) - (hours * 60);
          var seconds = LeftTimeInSecond - (minutes * 60) - (hours * 3600);
          if (String(hours).length === 1) hours = '0' + String(hours);
          if (String(minutes).length === 1) minutes = '0' + String(minutes);
          if (String(seconds).length === 1) seconds = '0' + String(seconds);
          $('.downTime').text('Hátra lévő idő: ' + hours + separator + minutes + separator + seconds);
          LeftTimeInSecond = LeftTimeInSecond - 1;
        }, 1000);
      }

    })
    .fail(function() {
      //alert("hiba");
    })
    .always(function() {
      //alert('mindig lefut');
    });
});
