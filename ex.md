## レポート 草案


#### 概要
一覧表示→詳細表示(keiyo2.ejsやkeiyo2_deatil.ejsのような形)

#### データ構造(スキーム)

- 面白かったゲーム3選

項目名 | 型 | 内容 
-|-|-
id | 数値 | 通し番号 | 
title | 文字列 | ゲーム名 | 
release | 文字列 | 発売日 | 
genre | 文字列 | ゲームのジャンル |
price | 文字列 | 値段(円)
commnet | 文字列 | 感想・言っておきたいことなど

- 今年の良かった曲5選

項目名 | 型 | 内容
-|-|-
id | 数値 | 通し番号
title | 文字列 | 曲名
artist | 文字列 | 歌手名
genre | 文字列 | ジャンル
release | 文字列 | リリース日
comment | 文字列 | 感想・言っておきたいことなど

- 好きなタバコ3選

項目名 | 型 | 内容
-|-|-
id | 数値 | 通し番号
brand | 文字列 | 銘柄
price | 文字列 | 値段(円)
tar | 文字列 | タール(mg)
nicotine | 文字列 | ニコチン(mg)
comment | 文字列 | 感想・言っておきたいことなど


#### ページ遷移

```mermaid

stateDiagram-v2
[*] --> 一覧表示
一覧表示 --> 詳細表示: res.render(href)
詳細表示 --> 編集画面: res.render
詳細表示 --> 削除画面: res.redirect
一覧表示 --> 追加画面: res.redirect
追加画面 --> 一覧表示: POST/music
編集画面 --> 登録完了ページ: res.render
削除画面 --> 削除確認画面: res.redirect
削除確認画面 --> 登録完了ページ: res.render
登録完了ページ --> 一覧表示: db(テンプレート)

```
~~~
app.get
~~~
でhtmlを取得、ejsを用いて表示と遷移を行う


#### ページ構造

- とくに音楽について

ページ | リソース名 | 中身
-|-|-|
GET/music | 一覧表示 | 表(id、title、artist) titleから詳細リンク　追加リンク
GET/music/:number | 詳細表示 | 全5曲の表＋編集リンク、削除リンク
GET/music/add |追加画面 | 空のリンク　--> POST/music
GET/music/delete/:delete_confirm | 削除画面 | 削除確認リンク
GET/music/delete_confirm/:number | 削除確認画面 | 項目を削除し、res.redirect --> 一覧表示リンク



#### 三つの案
- 面白いゲーム3選
・Hollow knight
・スーパーダンガンロンパ2　さよなら絶望学園
・ポケモンチャンピオンズ

- 今年の良かった曲５選
・Ghost Sequence
・ロックスター様
・Dreamer(PGR Ver.)
・タイムカプセル(feat.Yuaru & Nenne)
・桜心中

- 好きなタバコ3選
・ウィンストン　フィルター
・キャメルクラフト　6mm
・メビウス　8mm

