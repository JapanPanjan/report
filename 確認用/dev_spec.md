## 開発者向け仕様書

### 共通事項

#### 概要

本システムは今年の良かった曲・面白かったゲーム・好きなタバコについて登録・閲覧を行うWebアプリケーションである。本システムでは、三つの議題について一覧ページの閲覧・また各コンテンツに対しての詳細ページの閲覧・ユーザによる議題に対して新しい項目の追加・削除・編集が行える。

本システムでは今年の良かった曲5選・面白かったゲーム3選・好きなタバコの三選について、すべて同じページ構造・ページ遷移を取っており、リソース名も統一されている(データの項目のみ一部異なる)。また授業で説明されていないコード、技術に関しては一切用いていない。

#### ページ遷移(3システム共通)

このフローチャートは本システムの画面と、画面どうしの移り変わりを表したものである。フローチャート内の箱について、これらは一つの画面を表したものであり、同フローチャート内の矢印は画面の移り変わりを表している。また矢印に表示されている文章は画面遷移を行う際の利用者の操作を表す。
本システムは操作ごとに流れが決定されており、全てのシステムにおいて共通である。具体的には以下のような遷移を行う。

- 閲覧：一覧 → 曲名(もしくはブランド名)をクリック → 詳細
- 追加：一覧 → 追加リンク → 追加画面 → 追加ボタン → 登録完了ページ → 一覧
- 編集：詳細 → 編集リンク → 編集画面 → 登録ボタン → 登録完了ページ → 一覧
- 削除：詳細 → 削除リンク → 削除確認画面 → 削除する → 一覧

追加・編集・削除の操作を終えると、一覧表示の画面に戻るシステムとなっている。
また、本システムは削除処理のみ登録完了ページを通ることなく一覧表示画面に戻る構造である。削除は配列の番号で行うため、完了ページを表示した状態で再読み込みを行うと別のデータ(後ろのデータが繰り上がるため、同じ番号の別のデータ)が消えてしまう。それを防ぐために一覧へリダイレクトを行う。

```mermaid

stateDiagram-v2
[*] --> 一覧表示
一覧表示 --> 詳細表示: titleもしくはbrandをクリック
詳細表示 --> 編集画面: 編集リンクをクリック
詳細表示 --> 削除確認画面: 削除リンクをクリック
一覧表示 --> 追加画面: 追加リンクをクリック
追加画面 --> 登録完了ページ: 追加ボタンをクリック
編集画面 --> 登録完了ページ: 登録ボタンをクリック
削除確認画面 --> 一覧表示: 削除するをクリック
登録完了ページ --> 一覧表示: 一覧表示リンクをクリック

```

#### idについて(3システム共通)

一覧表示ページで表示しているidはすべて表示用の番号であり、URLの:numberに入力する値はすべて配列の番号(0スタート)となっている。新しく追加したデータのidは、登録されているデータのidの最大値＋1 とする(データが無い場合は1)。これにより削除のあとに追加してもidは重複しない。ただし、最大のidのデータを削除した場合はそのidが再び使われる。

#### 登録完了ページについて(3システム共通)

登録完了ページは追加処理と更新処理がres.renderで表示するテンプレートであり一覧表示へのリンクを置くものとする。

---

### 1. 今年の良かった曲5選

#### データ構造(スキーム)

開発したシステムについて、それぞれで用いるデータの構造について記している。今回一曲分のデータを六項目で構成しており、それぞれid、title、artist、genre、release、commentという名前で定義している。この表内において、項目名はプログラム内の名前、型は値の種類、内容はその項目に格納される物の説明である。とくにidは表示用であり、プログラムで決定する。またrelease は日付の入力欄（type="date"）から送られる「2026-11-04」の形の文字列として保存する。

項目名 | 型 | 内容
-|-|-
id | 数値(表示用) | 通し番号
title | 文字列 | 曲名
artist | 文字列 | 歌手名
genre | 文字列 | 音楽のジャンル
release | 文字列(type="date") | リリース日
comment | 文字列 | 感想・言っておきたいことなど

#### 初期データの値

初期データの値はデータ構造に合わせた六項目で構成される、サーバを起動した際に初めから登録されている五曲のデータである。これらに対してユーザは編集・追加・削除を行えるが、ユーザによる変更は全て変数に記録されるためサーバを再起動するとそれらは全て失われ、初期データの五曲だけが再度表示される構造をとっている。

id | title | artist | genre | release | comment   
-|-|-|-|-|-
1 | Ghost Sequence | East Of Eden| ロック | 2026-11-04 | 音が神
2 | ロックスター様 | ≒JOY | ロック | 2026-11-25 | アイドル曲なのにロック調で素晴らしい
3 | Dreamer(PGR Ver.) | PENGUIN RESEARCH | ロック | 2026-04-22 | 堀江、ありがとう
4 | タイムカプセル(feat.Yuaru & Nenne) | *Luna | ボカロ | 2026-09-14 | アークナイツと迷った
5 | 桜心中 | 御莉姫 | ロック | 2026-04-08 | 20年前すぎる、曲調が

#### ページ構造

ページ構造の表では一行が一つのリソースを表しており、リソース名に示されたURLにアクセスした際に表示される画面、処理がそれぞれページと中身の項で記されている。本システムでは画面を表示するリソース(一覧表示・詳細表示・追加画面・編集画面・削除確認画面)と、データを変更するリソース(追加処理・更新処理・削除処理)の二種類を用いている。
またページ遷移のフローチャートを辿ることでどの画面にどのような処理・更新で遷移するかを確認することができる。一例として編集を挙げると
GET/music/edit/:number → POST/music/update/:number
のように呼ばれ、ユーザが編集を行うことができる。

リソース名 | ページ | 中身
-|-|-|
GET/music | 一覧表示 | 表(id、title)を表示　詳細リンクのURLには配列の番号を使用　titleから詳細リンク、追加リンク
GET/music/:number | 詳細表示 | 1曲の表＋編集リンク、削除リンク
GET/music/add |追加画面 | 空のフォームをPOST/musicで送る
POST/music | 追加処理 | pushで追加し、res.renderで登録完了ページへ
GET/music/edit/:number | 編集画面 | 登録されている今の値が入ったフォームをPOST/music/update/:numberへ
POST/music/update/:number | 更新処理 | 値を書き換えて、登録完了ページへres.renderで遷移
GET/music/confirm/:number | 削除確認画面 | 削除する項目の表示、削除かやめるかの選択
GET/music/delete/:number | 削除処理 | spliceで削除　一覧表示ページへres.redirect

#### リソースごとの機能の詳細

この表はページ構造の表の各リソースについて、プログラム内で何をしているかを詳しく示したものである。列の内容であるリソース名・受け取る値・処理・返し方・例外処理についてそれぞれ

- リソース名：使用するURL名
- 受け取る値：URLやフォームから受け取るもの
- 処理：配列に対して行うこと
- 返し方：res.render か res.redirect か
- 例外処理：異常なときの扱い

である。とくに:numberを用いるリソースについては始めに番号が存在するかどうかを確認し、存在しなければ404を返すという仕様をとっている。また画面の表示にはres.renderを使用し、削除後の一覧表示への遷移(詳細はページ遷移の項目に記載)と追加画面の表示(htmlへの遷移)のみres.redirectを用いている。


リソース名 | 受け取る値 | 処理 | 返し方 | 例外処理
-|-|-|-|-
GET/music | なし | なし | res.render('music')に配列全体を渡す | なし
GET/music/:number | req.params.number |　配列から指定されたデータ一件を取り出す | res.render('music_detail')に取り出された一件のデータと番号を渡す| 存在しないデータの場合は404
GET/music/add | なし | なし | res.redirect('/public/music_new.html') | なし
POST/music | req.bodyの各項目(title・artist・genre・release・comment) | (a):idを現在ある最大の値に対して+1で決める　(b):そのidと受け取った値で一件のデータを作成　(c):pushで追加 | res.render('music_done')に追加したデータを渡す | なし
GET/music/edit/:number | req.params.number |　編集する一件のデータを取り出す | res.render('music_edit')に編集前のデータと番号を渡す | 存在しないデータの場合は404
POST/music/update/:number | req.params.number、req.bodyの変更内容 | 受け取った番号のデータを、元のデータに対して上書きする | res.render('music_done')に更新したデータを渡す | 存在しないデータの場合は404
GET/music/confirm/:number | req.params.number | 削除する一件のデータを取り出す | res.render('music_confirm')に削除するデータと番号を渡す | 存在しないデータの場合は404
GET/music/delete/:number | req.params.number | spliceで選択された番号のデータを削除 | res.redirect('/music') | 存在しないデータの場合は404

---

### 2. 面白かったゲーム3選

#### データ構造(スキーム)

項目名 | 型 | 内容 
-|-|-
id | 数値(表示用) | 通し番号 
title | 文字列 | ゲーム名 
price | 数値 | 値段(円)
genre | 文字列 | ゲームのジャンル 
release | 文字列(type="date") | 発売日 
comment | 文字列 | 感想・言っておきたいことなど

#### 初期データの値

id | title | price | genre | release | comment   
-|-|-|-|-|-
1 | Hollow knight | 1700 | メトロイドヴァニア | 2017-02-24 | 減点方式だと終わり、加点方式で神ゲー
2 | スーパーダンガンロンパ2　さよなら絶望学園 | 1960 | 推理ADV | 2012-07-26 | 問答無用、最高のゲーム　新作も買ってください
3 | ポケモンチャンピオンズ | 0 | ターン制ストラテジー | 2026-04-08 | スマホでポケモン対戦できるの革命や

#### ページ構造

リソース名 | ページ | 中身
-|-|-|
GET/game | 一覧表示 | 表(id、title)を表示　詳細リンクのURLには配列の番号を使用　titleから詳細リンク、追加リンク
GET/game/:number | 詳細表示 | 一項目の表＋編集リンク、削除リンク
GET/game/add |追加画面 | 空のフォームをPOST/gameで送る
POST/game | 追加処理 | pushで追加し、res.renderで登録完了ページへ
GET/game/edit/:number | 編集画面 |  登録されている今の値が入ったフォームをPOST/game/update/:numberへ
POST/game/update/:number | 更新処理 | 値を書き換えて、登録完了ページへres.renderで遷移
GET/game/confirm/:number | 削除確認画面 | 削除する項目の表示、削除かやめるかの選択
GET/game/delete/:number | 削除処理 | spliceで削除　一覧表示ページへres.redirect

#### リソースごとの機能の詳細

リソース名 | 受け取る値 | 処理 | 返し方 | 例外処理
-|-|-|-|-
GET/game | なし | なし | res.render('game')に配列全体を渡す | なし
GET/game/:number | req.params.number |　配列から指定されたデータ一件を取り出す | res.render('game_detail')に取り出された一件のデータと番号を渡す| 存在しないデータの場合は404
GET/game/add | なし | なし | res.redirect('/public/game_new.html') | なし
POST/game | req.bodyの各項目(title・price・genre・release・comment) | (a):idを現在ある最大の値に対して+1で決める　(b):そのidと受け取った値で一件のデータを作成　(c):pushで追加 この時、priceはNumber()で数値に変換 | res.render('game_done')に追加したデータを渡す | なし
GET/game/edit/:number | req.params.number |　編集する一件のデータを取り出す | res.render('game_edit')に編集前のデータと番号を渡す | 存在しないデータの場合は404
POST/game/update/:number | req.params.number、req.bodyの変更内容 | 受け取った番号のデータを、元のデータに対して上書きする.  この時、priceはNumber()で数値に変換 | res.render('game_done')に更新したデータを渡す | 存在しないデータの場合は404
GET/game/confirm/:number | req.params.number | 削除する一件のデータを取り出す | res.render('game_confirm')に削除するデータと番号を渡す | 存在しないデータの場合は404
GET/game/delete/:number | req.params.number | spliceで選択された番号のデータを削除 | res.redirect('/game') | 存在しないデータの場合は404

---

### 3. 好きなタバコ3選

#### データ構造(スキーム)

項目名 | 型 | 内容
-|-|-
id | 数値(表示用) | 通し番号
brand | 文字列 | 銘柄
price | 数値 | 値段(円)
tar | 数値 | タール(mg)
nicotine | 数値 | ニコチン(mg)
comment | 文字列 | 感想・言っておきたいことなど

#### 初期データの値

id | brand | price | tar | nicotine | comment   
-|-|-|-|-|-
1 | ウィンストン・フィルター | 540 | 12 | 0.9 | 一番うまいと思います　香りが芳醇
2 | キャメル・クラフト・6・ボックス | 450 | 6 | 0.6 | 金なし最善手　安定択
3 | メビウス・ライト・ボックス | 580 | 8 | 0.6 | ヤニネコも大好き　たまに吸うと美味しい

#### ページ構造

リソース名 | ページ | 中身
-|-|-|
GET/cigarette | 一覧表示 | 表(id、brand)を表示　詳細リンクのURLには配列の番号を使用　brandから詳細リンク、追加リンク
GET/cigarette/:number | 詳細表示 | 一項目の表＋編集リンク、削除リンク
GET/cigarette/add |追加画面 | 空のフォームをPOST/cigaretteで送る
POST/cigarette | 追加処理 | pushで追加し、res.renderで登録完了ページへ
GET/cigarette/edit/:number | 編集画面 |  登録されている今の値が入ったフォームをPOST/cigarette/update/:numberへ
POST/cigarette/update/:number | 更新処理 | 値を書き換えて、登録完了ページへres.renderで遷移
GET/cigarette/confirm/:number | 削除確認画面 | 削除する項目の表示、削除かやめるかの選択
GET/cigarette/delete/:number | 削除処理 | spliceで削除　一覧表示ページへres.redirect

#### リソースごとの機能の詳細

リソース名 | 受け取る値 | 処理 | 返し方 | 例外処理
-|-|-|-|-
GET/cigarette | なし | なし | res.render('cigarette')に配列全体を渡す | なし
GET/cigarette/:number | req.params.number |　配列から指定されたデータ一件を取り出す | res.render('cigarette_detail')に取り出された一件のデータと番号を渡す| 存在しないデータの場合は404
GET/cigarette/add | なし | なし | res.redirect('/public/cigarette_new.html') | なし
POST/cigarette | req.bodyの各項目(brand・price・tar・nicotine・comment) | (a):idを現在ある最大の値に対して+1で決める　(b):そのidと受け取った値で一件のデータを作成　(c):pushで追加　※この時、price、nicotine、tarはNumber()で数値に変換 | res.render('cigarette_done')に追加したデータを渡す | なし
GET/cigarette/edit/:number | req.params.number |　編集する一件のデータを取り出す | res.render('cigarette_edit')に編集前のデータと番号を渡す | 存在しないデータの場合は404
POST/cigarette/update/:number | req.params.number、req.bodyの変更内容 | 受け取った番号のデータを、元のデータに対して上書きする.  ※この時、price、nicotine、tarはNumber()で数値に変換| res.render('cigarette_done')に更新したデータを渡す | 存在しないデータの場合は404
GET/cigarette/confirm/:number | req.params.number | 削除する一件のデータを取り出す | res.render('cigarette_confirm')に削除するデータと番号を渡す | 存在しないデータの場合は404
GET/cigarette/delete/:number | req.params.number | spliceで選択された番号のデータを削除 | res.redirect('/cigarette') | 存在しないデータの場合は404

タバコのニコチンは小数で表されるため、step="0.1"を用いる