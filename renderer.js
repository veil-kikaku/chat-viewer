// ==========================
// renderer.js
// ==========================

const chatList =
    document.getElementById("chatList");

// --------------------------
// メイン描画
// --------------------------

function renderChats(chats){

    chatList.innerHTML="";

    if(chats.length===0){

        chatList.innerHTML=`
<div class="empty">
チャットがありません
</div>
`;

        return;

    }

    for(const chat of chats){

        chatList.appendChild(

            createChatCard(chat)

        );

    }

}

// --------------------------
// カード生成
// --------------------------

function createChatCard(chat){

    const card=document.createElement("div");

    card.className=`chat ${chat.type}`;

    card.innerHTML=`

<img
class="icon"
src="${chat.icon||""}"
loading="lazy">

<div class="content">

${createHeader(chat)}

${createBody(chat)}

</div>

`;

    return card;

}

// --------------------------
// Header
// --------------------------

function createHeader(chat){

    return `

<div class="chatHeader">

<span class="author">

${escape(chat.author)}

</span>

${renderBadges(chat.badges)}

${renderType(chat)}

<span class="time">

${escape(chat.time)}

</span>

</div>

`;

}

// --------------------------
// Body
// --------------------------

function createBody(chat){

    let html="";

    switch(chat.type){

        case "superchat":

            html+=`

<div class="superAmount">

${escape(chat.amount)}

</div>

`;

            break;

        case "membership":

            if(chat.header){

                html+=`

<div class="membershipHeader">

${escape(chat.header)}

</div>

`;

            }

            break;

        case "gift":

            if(chat.header){

                html+=`

<div class="giftHeader">

${escape(chat.header)}

</div>

`;

            }

            break;

    }

    html+=`

<div class="message">

${chat.message}

</div>

`;

    return html;

}

// --------------------------
// バッジ
// --------------------------

function renderBadges(badges){

    if(!badges) return "";

    let html="";

    for(const badge of badges){

        if(!badge.icon) continue;

        html+=`

<img

class="badge"

src="${badge.icon}"

title="${escape(badge.tooltip)}"

loading="lazy">

`;

    }

    return html;

}

// --------------------------
// 種類表示
// --------------------------

function renderType(chat){

    switch(chat.type){

        case "superchat":

            return `
<span class="type super">
SUPER CHAT
</span>
`;

        case "membership":

            return `
<span class="type member">
MEMBER
</span>
`;

        case "gift":

            return `
<span class="type gift">
GIFT
</span>
`;

        default:

            return "";

    }

}

// --------------------------
// escape
// --------------------------

function escape(text){

    if(!text) return "";

    return text
        .replace(/&/g,"&amp;")
        .replace(/</g,"&lt;")
        .replace(/>/g,"&gt;");

}