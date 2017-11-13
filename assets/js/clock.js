$(document).ready(function() {
  var LeftTimeInSecond = null;
  var seged = 0;
  var timerInterval = null;
  var NotificationTime = null;
  var SetTimeOutTime = null;

  timer();

  $('#renewingsession').click(function() {
    $.ajax('?page=api&method=sessionrenew')
      .done(function(data) {
        if (data === 'success') {
          $('#renewsession').modal('hide');
          seged = 0;
          clearInterval(timerInterval);
          timer();
        }
      })
  });

  $('#renewsession').on('hidden.bs.modal', function(event) {
    if (event.type == 'hidden') {
      $.ajax('?page=api&method=sessiondata')
        .done(function(data) {
          if (data != 'false') {
            var obj = $.parseJSON(data);
            NotificationTime = parseInt(obj.notificationTime);
          }
        });
      var date = new Date();
      date.setTime(date.getTime() + (NotificationTime * 1000));
      $.cookie("renewmodalshow", false, { expires: date });
    }
  });

  function timer() {
    $.ajax('?page=api&method=sessiondata')
      .done(function(data) {
        if (data != 'false') {
          var obj = $.parseJSON(data);
          SetTimeOutTime = parseInt(obj.endtime);
          LeftTimeInSecond = parseInt(obj.endtime);
          NotificationTime = parseInt(obj.notificationTime);

          setTimeout(function() {
            location.reload();
          }, SetTimeOutTime * 1000);

          timerInterval = setInterval(function() {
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

            if ($.cookie('renewmodalshow') == undefined || $.cookie('renewmodalshow') == true) {
              if (LeftTimeInSecond < NotificationTime) {
                seged = seged + 1;
                if (seged == 1) {
                  $('#renewsession').modal('show');
                } else {
                  return;
                }
              }
            }

          }, 1000);
        }

      });
  }
});
