"use strict";
const express = require("express");
const app = express();

app.set('view engine', 'ejs');
app.use("/public", express.static(__dirname + "/public"));
app.use(express.urlencoded({ extended: true }));

let cigarette = [
    {id:1, brand:"ウィンストン・フィルター", price:540, tar:12, nicotine:0.9, comment:"一番うまいと思います　香りが芳醇"},
    {id:2, brand:"キャメル・クラフト・6・ボックス", price:450, tar:6, nicotine:0.6, comment:"金なし最善手　安定択"},
    {id:3, brand:"メビウス・ライト・ボックス", price:580, tar:8, nicotine:0.6, comment:"ヤニネコも大好き　たまに吸うと美味しい"},
];

// 一覧表示
app.get("/cigarette",(req,res) => {
    res.render('cigarette',{data: cigarette} ); 
    //data という名前で cigarette.ejsに配列全体を送信し、表示
});

// 追加に係る
app.get("/cigarette/add",(req,res) => {
    res.redirect('/public/cigarette_new.html');
    // redirectで cigarette_new.htmlへ移動
});

// 詳細表示
app.get("/cigarette/:number",(req,res) => {
    const number = req.params.number;
    const detail = cigarette[number];
    if (detail == undefined) { // detailが空であれば、404を返す、numberは少なくともdetailがなければ存在しないため書く必要なし
        res.status(404).send('page not found');
        return;
    }
    res.render('cigarette_detail',{id: number,data: detail});
    // id という名前で number(配列)を、data という名前で detail(let cigarette内)を cigarette_detail.ejsに送信し、表示
});

//消去に係る
app.get("/cigarette/delete/:number",(req,res) =>{
    if (cigarette[req.params.number] == undefined) { 
        res.status(404).send('page not found');
        return;
    } // 削除する前に指定された番号[req.params.number]が存在するかの確認を行う　なければ404を返す
    cigarette.splice(req.params.number,1);
    res.redirect('/cigarette');
    // redirectで cigarette(一覧表示)へ移動
});

//編集画面の表示
app.get("/cigarette/edit/:number",(req,res) =>{
    const number = req.params.number;
    const detail = cigarette[number];
     if (detail == undefined) { // detailが空であれば、404を返す
        res.status(404).send('page not found');
        return;
    }
    res.render('cigarette_edit',{id: number, data: detail});
    // id という名前で number(配列)を、data という名前で detail(let cigarette内)を cigarette_edit.ejsに送信し、表示
});

// 削除確認画面の表示
app.get("/cigarette/confirm/:number",(req,res) => {
    const number = req.params.number;
    const detail = cigarette[number];
     if (detail == undefined) { // detailが空であれば、404を返す
        res.status(404).send('page not found');
        return;
    }
    res.render('cigarette_confirm',{id: number,data: detail});
    // 削除で選択されたデータの番号、データを受け取り、res.render でcigarette_confirm.ejsに 送信、表示
    //削除で送信するのは一件のデータなので、data:　で送信するのは配列全体のcigaretteではなく、detailに注意
});

// 追加の詳細に係る
app.post("/cigarette",(req,res) => {
    let max = 0;
    for (let row of cigarette){
        if (row.id > max){
            max = row.id;
    }
} // cigarette内を全て確認し、maxよりもrow.idが大きいものがあれば、maxをrow.idに置き換える　その後置き換えた値に+1をする
    max = max + 1;
    const id = max;
    const brand = req.body.brand;
    const price = Number(req.body.price); // 数値の項目なのでNumber()で数値に変換
    const tar = Number(req.body.tar); // 数値の項目なのでNumber()で数値に変換
    const nicotine = Number(req.body.nicotine); // 数値の項目なのでNumber()で数値に変換
    const comment = req.body.comment;
    const newdata = ({id: id,brand: brand,price: price,tar: tar,nicotine: nicotine,comment: comment});
    cigarette.push(newdata);
    console.log(cigarette);
    res.render('cigarette_done',{data: newdata});
    // constで再代入を不可にし、pushでそれぞれの項目を追加、cigarette_done.ejsに送信、表示
});

// 更新に係る
app.post("/cigarette/update/:number",(req,res) => {
    if (cigarette[req.params.number] == undefined) { // 指定された番号のデータが存在しなければ、404を返す
        res.status(404).send('page not found');
        return;
    } // 先に確認　送られた番号のデータが存在しなければ404を返す
    cigarette[req.params.number].brand = req.body.brand;
    cigarette[req.params.number].price = Number(req.body.price); // 数値の項目なのでNumber()で数値に変換
    cigarette[req.params.number].tar = Number(req.body.tar); // 数値の項目なのでNumber()で数値に変換
    cigarette[req.params.number].nicotine = Number(req.body.nicotine); // 数値の項目なのでNumber()で数値に変換
    cigarette[req.params.number].comment = req.body.comment;
    console.log(cigarette);
    res.render('cigarette_done',{data: cigarette[req.params.number]});
    // []内で受け取ったデータを bodyで受け取り、更新して cigarette_done.ejs に送信、表示
});

app.listen(8080, () => console.log("Example app listening on port 8080!"));

