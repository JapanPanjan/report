"use strict";
const express = require("express");
const app = express();

app.set('view engine', 'ejs');
app.use("/public", express.static(__dirname + "/public"));
app.use(express.urlencoded({ extended: true }));

let music = [
    {id:1, title:"Ghost Sequence", artist:"East Of Eden", genre:"ロック", release:"2026-11-04", comment:"音が神"},
    {id:2, title:"ロックスター様", artist:"≒JOY", genre:"ロック", release:"2026-11-25", comment:"アイドル曲なのにロック調で素晴らしい"},
    {id:3, title:"Dreamer(PGR Ver.)", artist:"PENGUIN RESEARCH", genre:"ロック", release:"2026-04-22", comment:"堀江、ありがとう"},
    {id:4, title:"タイムカプセル(feat.Yuaru & Nenne)", artist:"*Luna", genre:"ボカロ", release:"2026-09-14", comment:"アークナイツと迷った"},
    {id:5, title:"桜心中", artist:"御莉姫", genre:"ロック", release:"2026-04-08", comment:"20年前すぎる、曲調が"},
];

// 一覧表示
app.get("/music",(req,res) => {
    res.render('music',{data: music} ); 
    //data という名前で music.ejsに配列全体を送信し、表示
});

// 追加に係る
app.get("/music/add",(req,res) => {
    res.redirect('/public/music_new.html');
    // redirectで music_new.htmlへ移動
});

// 詳細表示
app.get("/music/:number",(req,res) => {
    const number = req.params.number;
    const detail = music[number];
    if (detail == undefined) { // detailが空であれば、404を返す、numberは少なくともdetailがなければ存在しないため書く必要なし
        res.status(404).send('page not found');
        return;
    }
    res.render('music_detail',{id: number,data: detail});
    // id という名前で number(配列)を、data という名前で detail(let music内)を music_detail.ejsに送信し、表示
});

//消去に係る
app.get("/music/delete/:number",(req,res) =>{
    if (music[req.params.number] == undefined) { 
        res.status(404).send('page not found');
        return;
    } // 削除する前に指定された番号[req.params.number]が存在するかの確認を行う　なければ404を返す
    music.splice(req.params.number,1);
    res.redirect('/music');
    // redirectで music(一覧表示)へ移動
});

//編集画面の表示
app.get("/music/edit/:number",(req,res) =>{
    const number = req.params.number;
    const detail = music[number];
     if (detail == undefined) { // detailが空であれば、404を返す
        res.status(404).send('page not found');
        return;
    }
    res.render('music_edit',{id: number, data: detail});
    // id という名前で number(配列)を、data という名前で detail(let music内)を music_edit.ejsに送信し、表示
});

// 削除確認画面の表示
app.get("/music/confirm/:number",(req,res) => {
    const number = req.params.number;
    const detail = music[number];
     if (detail == undefined) { // detailが空であれば、404を返す
        res.status(404).send('page not found');
        return;
    }
    res.render('music_confirm',{id: number,data: detail});
    // 削除で選択されたデータの番号、データを受け取り、res.render でmusic_confirm.ejsに 送信、表示
    //削除で送信するのは一件のデータなので、data:　で送信するのは配列全体のmusicではなく、detailに注意
});

// 追加の詳細に係る
app.post("/music",(req,res) => {
    let max = 0;
    for (let row of music){
        if (row.id > max){
            max = row.id;
    }
} // music内を全て確認し、maxよりもrow.idが大きいものがあれば、maxをrow.idに置き換える　その後置き換えた値に+1をする
    max = max + 1;
    const id = max;
    const title = req.body.title;
    const artist = req.body.artist;
    const genre = req.body.genre;
    const release = req.body.release;
    const comment = req.body.comment;
    const newdata = ({id: id,title: title,artist: artist,genre: genre,release: release,comment: comment});
    music.push(newdata);
    console.log(music);
    res.render('music_done',{data: newdata});
    // constで再代入を不可にし、pushでそれぞれの項目を追加、music_done.ejsに送信、表示
});

// 更新に係る
app.post("/music/update/:number",(req,res) => {
    if (music[req.params.number] == undefined) { // 指定された番号のデータが存在しなければ、404を返す
        res.status(404).send('page not found');
        return;
    } // 先に確認　送られた番号のデータが存在しなければ404を返す
    music[req.params.number].title = req.body.title;
    music[req.params.number].artist = req.body.artist;
    music[req.params.number].genre = req.body.genre;
    music[req.params.number].release = req.body.release;
    music[req.params.number].comment = req.body.comment;
    console.log(music);
    res.render('music_done',{data: music[req.params.number]});
    // []内で受け取ったデータを bodyで受け取り、更新して music_done.ejs に送信、表示
});

app.listen(8080, () => console.log("Example app listening on port 8080!"));

