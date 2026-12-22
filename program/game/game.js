"use strict";
const express = require("express");
const app = express();

app.set('view engine', 'ejs');
app.use("/public", express.static(__dirname + "/public"));
app.use(express.urlencoded({ extended: true }));

let game = [
    {id:1, title:"Hollow knight", price:1700, genre:"メトロイドヴァニア", release:"2017-02-24", comment:"減点方式だと終わり、加点方式で神ゲー"},
    {id:2, title:"スーパーダンガンロンパ2　さよなら絶望学園", price:1960, genre:"推理ADV", release:"2012-07-26", comment:"問答無用、最高のゲーム　新作も買ってください"},
    {id:3, title:"ポケモンチャンピオンズ", price:0, genre:"ターン制ストラテジー", release:"2026-04-08", comment:"スマホでポケモン対戦できるの革命や"},
];

// 一覧表示
app.get("/game",(req,res) => {
    res.render('game',{data: game} ); 
    //data という名前で game.ejsに配列全体を送信し、表示
});

// 追加に係る
app.get("/game/add",(req,res) => {
    res.redirect('/public/game_new.html');
    // redirectで game_new.htmlへ移動
});

// 詳細表示
app.get("/game/:number",(req,res) => {
    const number = req.params.number;
    const detail = game[number];
    if (detail == undefined) { // detailが空であれば、404を返す、numberは少なくともdetailがなければ存在しないため書く必要なし
        res.status(404).send('page not found');
        return;
    }
    res.render('game_detail',{id: number,data: detail});
    // id という名前で number(配列)を、data という名前で detail(let game内)を game_detail.ejsに送信し、表示
});

//消去に係る
app.get("/game/delete/:number",(req,res) =>{
    if (game[req.params.number] == undefined) { 
        res.status(404).send('page not found');
        return;
    } // 削除する前に指定された番号[req.params.number]が存在するかの確認を行う　なければ404を返す
    game.splice(req.params.number,1);
    res.redirect('/game');
    // redirectで game(一覧表示)へ移動
});

//編集画面の表示
app.get("/game/edit/:number",(req,res) =>{
    const number = req.params.number;
    const detail = game[number];
     if (detail == undefined) { // detailが空であれば、404を返す
        res.status(404).send('page not found');
        return;
    }
    res.render('game_edit',{id: number, data: detail});
    // id という名前で number(配列)を、data という名前で detail(let game内)を game_edit.ejsに送信し、表示
});

// 削除確認画面の表示
app.get("/game/confirm/:number",(req,res) => {
    const number = req.params.number;
    const detail = game[number];
     if (detail == undefined) { // detailが空であれば、404を返す
        res.status(404).send('page not found');
        return;
    }
    res.render('game_confirm',{id: number,data: detail});
    // 削除で選択されたデータの番号、データを受け取り、res.render でgame_confirm.ejsに 送信、表示
    //削除で送信するのは一件のデータなので、data:　で送信するのは配列全体のgameではなく、detailに注意
});

// 追加の詳細に係る
app.post("/game",(req,res) => {
    let max = 0;
    for (let row of game){
        if (row.id > max){
            max = row.id;
    }
} // game内を全て確認し、maxよりもrow.idが大きいものがあれば、maxをrow.idに置き換える　その後置き換えた値に+1をする
    max = max + 1;
    const id = max;
    const title = req.body.title;
    const price = Number(req.body.price); // 数値の項目なのでNumber()で数値に変換
    const genre = req.body.genre;
    const release = req.body.release;
    const comment = req.body.comment;
    const newdata = ({id: id,title: title,price: price,genre: genre,release: release,comment: comment});
    game.push(newdata);
    console.log(game);
    res.render('game_done',{data: newdata});
    // constで再代入を不可にし、pushでそれぞれの項目を追加、game_done.ejsに送信、表示
});

// 更新に係る
app.post("/game/update/:number",(req,res) => {
    if (game[req.params.number] == undefined) { // 指定された番号のデータが存在しなければ、404を返す
        res.status(404).send('page not found');
        return;
    } // 先に確認　送られた番号のデータが存在しなければ404を返す
    game[req.params.number].title = req.body.title;
    game[req.params.number].price = Number(req.body.price); // 数値の項目なのでNumber()で数値に変換
    game[req.params.number].genre = req.body.genre;
    game[req.params.number].release = req.body.release;
    game[req.params.number].comment = req.body.comment;
    console.log(game);
    res.render('game_done',{data: game[req.params.number]});
    // []内で受け取ったデータを bodyで受け取り、更新して game_done.ejs に送信、表示
});

app.listen(8080, () => console.log("Example app listening on port 8080!"));

