var id = document.selection ? document.selection.createRange().text : document.getSelection().toString().trim();
var title = '動画のショートコードを生成しました';
var url = '[ccube-video id=' + id.trim() + ']';
var alert = '動画のIDを選択した状態で実行してください';

if(id) {
  window.prompt(title, url);
} else {
  window.alert(alert);
}
void(0);
