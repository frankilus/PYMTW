const preview = document.querySelector('iframe');
const fields = ['type','brand','tone'].map(id=>document.getElementById(id));
function refresh() {
  // Only public brand options enter the widget URL. Calculator inputs stay inside the frame.
  const opts = new URLSearchParams(fields.map(field=>[field.id, field.value.trim()]));
  preview.contentWindow.location.replace(new URL('widget.html#' + opts, location.href).href);
}
fields.forEach(field=>field.addEventListener('input',refresh));
