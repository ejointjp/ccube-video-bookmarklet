var id = document.selection ? document.selection.createRange().text : document.getSelection().toString().trim();
var title = '動画のHTMLタグを生成しました';
var url = '<div class="video-g" data-video="' + id.trim() + '"></div>';
var alert = '動画のIDを選択した状態で実行してください';

if(id) {
  window.prompt(title, url);
} else {
  window.alert(alert);
}
void(0);
