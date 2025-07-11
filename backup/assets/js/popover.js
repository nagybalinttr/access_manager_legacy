$(document).ready(function(){
  $('[data-toggle="popover"]').popover({
    placement : 'bottom',
    trigger: 'click',
    title: '<h3 class="custom-title"><span class="glyphicon glyphicon-info-sign"></span> Popover Info</h3>',
        content : "<p>This is a <em>simple example</em> demonstrating how to insert HTML code inside <mark><strong>Bootstrap popover</strong></mark>.</p>",
        html: true
  });
});
