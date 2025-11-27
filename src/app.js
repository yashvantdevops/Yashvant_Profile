$(function() {
  const $status = $('#status');
  const $results = $('#results');

  $('#loadBtn').on('click', function() {
    $status.text('Loading...');
    $results.empty();

    // Demo API: JSONPlaceholder
    $.ajax({
      url: 'https://jsonplaceholder.typicode.com/posts?_limit=5',
      method: 'GET',
      dataType: 'json',
      timeout: 8000
    })
    .done(function(data) {
      $status.text('Loaded successfully.');
      data.forEach(function(item) {
        $results.append(`<li><strong>${item.id}:</strong> ${item.title}</li>`);
      });
    })
    .fail(function(jqXHR, textStatus, errorThrown) {
      $status.text('Error: ' + (errorThrown || textStatus));
    });
  });
});
