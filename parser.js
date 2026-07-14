// ==========================
// parser.js
// yt-dlp JSONL Parser
// ==========================

function parseChat(text){

    const chats=[];

    const lines=text
        .split(/\r?\n/)
        .filter(line=>line.trim()!=="");

    for(const line of lines){

        let json;

        try{

            json=JSON.parse(line);

        }catch{

            continue;

        }

        const replay=json.replayChatItemAction;

        if(!replay) continue;

        const actions=replay.actions||[];

        for(const action of actions){

            if(!action.addChatItemAction) continue;

            const item=action.addChatItemAction.item;

            parseRenderer(item,chats);

        }

    }

    return chats;

}

// ==========================
// Renderer判定
// ==========================

function parseRenderer(item,chats){

    if(item.liveChatTextMessageRenderer){

        chats.push(
            parseText(
                item.liveChatTextMessageRenderer
            )
        );

        return;

    }

    if(item.liveChatPaidMessageRenderer){

        chats.push(
            parseSuperChat(
                item.liveChatPaidMessageRenderer
            )
        );

        return;

    }

    if(item.liveChatMembershipItemRenderer){

        chats.push(
            parseMembership(
                item.liveChatMembershipItemRenderer
            )
        );

        return;

    }

    if(item.liveChatSponsorshipsGiftPurchaseAnnouncementRenderer){

        chats.push(
            parseGiftPurchase(
                item.liveChatSponsorshipsGiftPurchaseAnnouncementRenderer
            )
        );

        return;

    }

}

// ==========================
// 通常チャット
// ==========================

function parseText(r){

    return{

        type:"chat",

        author:r.authorName?.simpleText ?? "",

        icon:getThumbnail(r.authorPhoto),

        badges:getBadges(r.authorBadges),

        message:parseRuns(r.message),

        time:r.timestampText?.simpleText ?? ""

    };

}

// ==========================
// スーパーチャット
// ==========================

function parseSuperChat(r){

    return{

        type:"superchat",

        author:r.authorName?.simpleText ?? "",

        icon:getThumbnail(r.authorPhoto),

        badges:getBadges(r.authorBadges),

        message:parseRuns(r.message),

        amount:r.purchaseAmountText?.simpleText ?? "",

        time:r.timestampText?.simpleText ?? ""

    };

}

// ==========================
// メンバー加入
// ==========================

function parseMembership(r){

    return{

        type:"membership",

        author:r.authorName?.simpleText ?? "",

        icon:getThumbnail(r.authorPhoto),

        badges:getBadges(r.authorBadges),

        message:parseRuns(r.message),

        header:r.headerSubtext?.simpleText ?? "",

        time:r.timestampText?.simpleText ?? ""

    };

}

// ==========================
// ギフト購入
// ==========================

function parseGiftPurchase(r){

    return{

        type:"gift",

        author:r.authorName?.simpleText ?? "",

        icon:getThumbnail(r.authorPhoto),

        badges:getBadges(r.authorBadges),

        message:getRunsText(r.primaryText),

        header:r.header?.simpleText ?? "",

        time:r.timestampText?.simpleText ?? ""

    };

}

// ==========================
// Runs
// ==========================

function parseRuns(message){

    if(!message) return "";

    if(!message.runs) return "";

    let html="";

    for(const run of message.runs){

        if(run.text){

            html+=escapeHTML(run.text);

        }

        if(run.emoji){

            const thumb=getThumbnail(
                run.emoji.image
            );

            if(thumb){

                html+=`
<img
class="emoji"
src="${thumb}"
title="${run.emoji.shortcuts?.[0]??""}">
`;

            }else{

                html+="😀";

            }

        }

    }

    return html;

}

// ==========================
// Utility
// ==========================

function getRunsText(obj){

    if(!obj) return "";

    if(!obj.runs) return "";

    return obj.runs
        .map(r=>r.text??"")
        .join("");

}

function getThumbnail(photo){

    if(!photo) return "";

    const list=photo.thumbnails;

    if(!list || list.length===0)
        return "";

    return list[list.length-1].url;

}

function getBadges(badges){

    if(!badges) return [];

    return badges.map(badge=>{

        return{

            icon:getThumbnail(

                badge.liveChatAuthorBadgeRenderer
                ?.customThumbnail

            ),

            tooltip:

                badge.liveChatAuthorBadgeRenderer
                ?.tooltip ?? ""

        };

    });

}

function escapeHTML(text){

    return text
        .replace(/&/g,"&amp;")
        .replace(/</g,"&lt;")
        .replace(/>/g,"&gt;");

}