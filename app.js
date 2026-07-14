// ==========================
// YouTube Chat Viewer
// app.js
// ==========================

let chats = [];

// --------------------------
// Elements
// --------------------------

const fileInput = document.getElementById("fileInput");
const dropArea = document.getElementById("dropArea");

const chatCount = document.getElementById("chatCount");
const userCount = document.getElementById("userCount");

const searchBox = document.getElementById("searchBox");
const typeFilter = document.getElementById("typeFilter");

// --------------------------
// File Input
// --------------------------

fileInput.addEventListener("change", e => {

    const file = e.target.files[0];

    if(file){

        loadFile(file);

    }

});

// --------------------------
// Drag & Drop
// --------------------------

dropArea.addEventListener("dragover", e=>{

    e.preventDefault();

    dropArea.classList.add("drag");

});

dropArea.addEventListener("dragleave", ()=>{

    dropArea.classList.remove("drag");

});

dropArea.addEventListener("drop", e=>{

    e.preventDefault();

    dropArea.classList.remove("drag");

    const file = e.dataTransfer.files[0];

    if(file){

        loadFile(file);

    }

});

// --------------------------
// Load File
// --------------------------

async function loadFile(file){

    try{

        const text = await file.text();

        chats = parseChat(text);

        updateSummary();

        render();

    }
    catch(err){

        console.error(err);

        alert("JSONの読み込みに失敗しました");

    }

}

// --------------------------
// Summary
// --------------------------

function updateSummary(){

    chatCount.textContent = chats.length;

    const users = new Set();

    chats.forEach(chat=>{

        if(chat.author){

            users.add(chat.author);

        }

    });

    userCount.textContent = users.size;

}

// --------------------------
// Render
// --------------------------

function render(){

    const keyword =
        searchBox.value.toLowerCase();

    const type =
        typeFilter.value;

    const filtered = chats.filter(chat=>{

        if(type !== "all" &&
           chat.type !== type){

            return false;

        }

        if(keyword===""){

            return true;

        }

        const author =
            (chat.author || "")
            .toLowerCase();

        const message =
            stripHTML(chat.message || "")
            .toLowerCase();

        return (
            author.includes(keyword)
            ||
            message.includes(keyword)
        );

    });

    renderChats(filtered);

}

// --------------------------
// Events
// --------------------------

searchBox.addEventListener("input",render);

typeFilter.addEventListener("change",render);

// --------------------------
// Utils
// --------------------------

function stripHTML(html){

    const div =
        document.createElement("div");

    div.innerHTML = html;

    return div.textContent || "";

}