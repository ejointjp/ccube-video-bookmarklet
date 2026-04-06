var id = document.selection ? document.selection.createRange().text : document.getSelection().toString().trim();
var title = '動画のURLを生成しました';
var url = 'https://video.ccube.co.jp/apps/movie/' + id;
var alert = '動画のIDを選択した状態で実行してください';

if(id) {
  window.prompt(title, url);
} else {
  window.alert(alert);
}
void(0);
