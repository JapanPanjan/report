## 管理者向け仕様書

#### 動作環境

はじめに動作環境である。動作環境はそれぞれ

- Node.js v26.12.1
- npm 11.20.0
- git version 2.50.1 (Apple Git-155)

である。少なくともこのバージョンである場合は動作を確認できている。ターミナルでは`node -v`、`npm -v`、`git -v`を入力することでそれぞれのバージョンを確認できるため、初めに確認をしておくのが良い。

#### インストール方法

次にインストール方法について記す。まずはターミナルにおいて任意のフォルダに移動を行う。その後githubよりcloneを行う。用いるURLは`https://github.com/JapanPanjan/report`である。これを利用し、ターミナルに以下のコマンドを打ち込む。

```
git clone https://github.com/JapanPanjan/report
```

これを打ち込むことで
```
Cloning into 'report'...
remote: Enumerating objects: 1002, done.
remote: Counting objects: 100% (1002/1002), done.
remote: Compressing objects: 100% (748/748), done.
remote: Total 1002 (delta 206), reused 988 (delta 192), pack-reused 0 (from 0)
Receiving objects: 100% (1002/1002), 1.09 MiB | 1.74 MiB/s, done.
Resolving deltas: 100% (206/206), done.
```
のようにターミナルで表示される。これが表示されていればgithubからのcloneは完了である。上記が表示されていれば、次に以下のコマンドをターミナルに一行ずつ打ち込む。

```
cd report/program
npm install
```

これを行うことにより必要なパッケージのインストールが行われ、アプリケーションのインストールは完了となる。とくに以下のような表示がターミナルで存在すれば問題なくインストールを行えている。この時表示される数値は環境やタイミングによって変動するため、値が完全一致していることを確認する必要はない。

```
added 76 packages, and audited 77 packages in 450ms

18 packages are looking for funding
  run `npm fund` for details

found 0 vulnerabilities
```

#### 起動方法

次にアプリケーションの起動方法について記す。先ほどgithubからcloneしてきたファイルについて、まずはターミナルで利用したいアプリケーション(music、game、cigarette)へ移動を行う。以下では音楽アプリケーション(music)について説明を行うが、game、cigaretteについても以下のコマンドと同様、cdの後をそれぞれのシステムのフォルダ名へ変更すればアプリケーションの起動が可能である。移動完了後、その下のコマンドもターミナルへ入力を行う。

```
cd music
node music.js
```

これらのコマンドをターミナルへ入力すると` Example app listening on port 8080! `と表示される。これが表示されていれば起動に成功したこととなる。
最後にWebブラウザ(Google Chromeなど)にてURL：http://localhost:8080/music をアドレス欄に入力することでアプリケーションの起動は完了となる。
とくに使用するアプリケーションを切り替える時、本システムは３つを同時に起動することは不可能である。そのため現在使用しているアプリケーションから別のアプリケーションへと変更する際は次項で説明している方法に沿って一度サーバを終了し、新しく起動を行う必要がある。
例えばmusicシステムからgameシステムに変更する際はまずcontrol + C(終了コマンド)をターミナル上で押下し、その後以下のコマンドをターミナルで入力する。
```
cd ../game
node game.js
```

#### 終了方法

アプリケーションを停止する場合はターミナルにおいて`control + C`を入力すれば良い。また`control + Z`を入力する場合は一時的にサーバが停止するが、サーバが消えるわけではないため基本的には使用しない。


#### エラー

ここでは確認できている、起こりうるエラーについて記す。以下の表ではエラーの症状、原因、対処方法について示している。

症状 | 原因 | 対処
-|-|-
Error: Cannot find module 'ejs' | npm installをしていない、または別のフォルダで実行した | programフォルダでnpm installを行う
npm installで「up to date」とだけ出て、何も入らない | programフォルダ以外で実行した | cd report/program で移動してから実行する
起動はするが、画面を開くとFailed to lookup viewと出る | それぞれのシステムのフォルダに移動せずに起動した | cd musicなどで移動してから起動
Error: listen EADDRINUSE: address already in use 0.0.0.0:8080 | 8080番を別のサーバが使っている(別のシステムが起動中、またはcontrol + Zで残ったもの) | 開いているサーバをcontrol + Cで止める。見つからなければlsof -i :8080 → kill PID
ブラウザにCannot GET /gamのように出る | URL の打ち間違い | URL が正しいか確認する
「page not found」と出る | 存在しない番号を開いた(仕様どおりの404) /game/deleteのように番号を付け忘れた場合も同様 | 一覧から開き直す
node: command not found | Node.jsが入っていない | Node.jsをインストールする


#### 分かっている不具合

最後に現在システムにおいて判明している不具合について説明を行う。以下では不具合の内容、理由、備考および注意を列挙している。

内容 | 理由 | 備考・注意
-|-|-
サーバを再起動すると、追加・編集・削除した内容が消え、初期データに戻る | データを変数に記録しているため | システムの仕様
3つのシステムを同時に起動できない(2つ目が EADDRINUSE で止まる) | すべてのシステムで8080番ポートを用いるため | システムの仕様
最大のidのデータを削除してから追加すると、そのidが再び使われる | idは最大値+1で定義しているため | システムの仕様
削除確認画面を通さず、URL /music/delete/番号(/game、/cigaretteも同様)を直接開くと、確認なしで削除される|削除を GET で行っているため | システムの仕様
編集画面で欄を空にして登録すると、空のまま保存される。値段などの数値の欄は 0 になる | 編集フォームに required が無いため | すべてが空になることを確認済みであり、各項目で入力してから登録するよう注意を払う必要がある
登録完了ページで再読み込みすると、同じデータがもう一度追加される　| 完了ページを、POST の結果として res.render で表示しているため | 同じ追加を2回送ると2件増えることを確認済みであり、ページの再度読み込みを行わないよう注意が必要である

