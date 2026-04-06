var id = document.selection ? document.selection.createRange().text : document.getSelection().toString();

console.log('id', id);
console.log('typeof id', typeof(id));
console.log('document.selection', document.selection);
console.log('document.selection.createRange().text', document.selection.createRange().text);
console.log('document.getSelection().toString()', document.getSelection().toString());