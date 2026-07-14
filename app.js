const fileInput=document.getElementById("fileInput");
const dropArea=document.getElementById("dropArea");

fileInput.addEventListener("change",loadFile);

dropArea.addEventListener("dragover",e=>{
    e.preventDefault();
    dropArea.classList.add("drag");
});

dropArea.addEventListener("dragleave",()=>{
    dropArea.classList.remove("drag");
});

dropArea.addEventListener("drop",e=>{

    e.preventDefault();

    dropArea.classList.remove("drag");

    const file=e.dataTransfer.files[0];

    readFile(file);

});

async function loadFile(){

    const file=fileInput.files[0];

    readFile(file);

}

async function readFile(file){

    if(!file) return;

    const text=await file.text();

    const json=JSON.parse(text);

    const chats=parseChat(json);

    document.getElementById("summary").textContent=
        `チャット数 ${chats.length}`;

    renderChats(chats);

}

function renderChats(chats){

    const list=document.getElementById("chatList");

    list.innerHTML="";

    for(const chat of chats){

        const div=document.createElement("div");

        div.className="chat";

        div.innerHTML=`

<img
class="icon"
src="${chat.icon}"
loading="lazy">

<div class="content">

<div class="header">

${chat.amount
?`<span class="amount">${chat.amount}</span>`
:""}

<span class="author">
${chat.author}
</span>

<span class="badges">
${renderBadges(chat.badges)}
</span>

<span class="time">
${chat.time}
</span>

</div>

<div class="message">

${chat.header
?`<div class="membershipHeader">
${chat.header}
</div>`
:""}

${chat.message}

</div>

</div>

`;

        list.appendChild(div);

    }

}

function renderBadges(badges){

    if(!badges) return "";

    let html="";

    for(const badge of badges){

        const thumb=
        badge.liveChatAuthorBadgeRenderer
        ?.customThumbnail
        ?.thumbnails
        ?.at(-1);

        if(!thumb) continue;

        html+=`
<img
class="badge"
src="${thumb.url}">
`;

    }

    return html;

}

div.className=`chat ${chat.type}`;