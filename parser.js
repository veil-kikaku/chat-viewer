function parseChat(text){

    const chats=[];

    const lines=text
        .split(/\r?\n/)
        .filter(v=>v.trim());

    for(const line of lines){

        const json=JSON.parse(line);

        const replay=json.replayChatItemAction;

        if(!replay) continue;

        for(const action of replay.actions){

            if(action.addChatItemAction){

                const item=
                action.addChatItemAction.item;

                parseRenderer(item,chats);

            }

        }

    }

    return chats;

}

function parseRenderer(item,chats){

    if(item.liveChatTextMessageRenderer){

        chats.push(parseText(
            item.liveChatTextMessageRenderer
        ));
        return;

    }

    if(item.liveChatPaidMessageRenderer){

        chats.push(parseSuperChat(
            item.liveChatPaidMessageRenderer
        ));
        return;

    }

    if(item.liveChatMembershipItemRenderer){

        chats.push(parseMembership(
            item.liveChatMembershipItemRenderer
        ));
        return;

    }

    if(item.liveChatSponsorshipsGiftPurchaseAnnouncementRenderer){

        chats.push(parseGiftPurchase(
            item.liveChatSponsorshipsGiftPurchaseAnnouncementRenderer
        ));
        return;

    }

    if(item.liveChatSponsorshipsGiftRedemptionAnnouncementRenderer){

        chats.push(parseGiftReceive(
            item.liveChatSponsorshipsGiftRedemptionAnnouncementRenderer
        ));
        return;

    }

}

function parseText(renderer){

    return{

        type:"chat",

        author:
        renderer.authorName?.simpleText ?? "",

        icon:
        renderer.authorPhoto
        ?.thumbnails?.at(-1)?.url ?? "",

        message:
        parseRuns(renderer.message),

        time:
        renderer.timestampText?.simpleText ?? "",

        badges:
        renderer.authorBadges ?? []

    };

}

function parseRuns(message){

    if(!message) return "";

    let html="";

    for(const run of message.runs){

        if(run.text){

            html+=escapeHTML(run.text);

        }

        if(run.emoji){

            const img=
            run.emoji.image
            ?.thumbnails
            ?.at(-1);

            if(img){

                html+=`
<img
class="emoji"
src="${img.url}"
title="${run.emoji.shortcuts?.[0]??""}">
`;

            }

        }

    }

    return html;

}

function escapeHTML(str){

    return str
        .replaceAll("&","&amp;")
        .replaceAll("<","&lt;")
        .replaceAll(">","&gt;");
}

function parseSuperChat(r){

    return{

        type:"superchat",

        author:r.authorName?.simpleText ?? "",

        icon:r.authorPhoto?.thumbnails?.at(-1)?.url ?? "",

        message:parseRuns(r.message),

        amount:r.purchaseAmountText?.simpleText ?? "",

        color:r.bodyBackgroundColor,

        time:r.timestampText?.simpleText ?? "",

        badges:r.authorBadges ?? []

    };

}

function parseMembership(r){

    return{

        type:"membership",

        author:r.authorName?.simpleText ?? "",

        icon:r.authorPhoto?.thumbnails?.at(-1)?.url ?? "",

        header:r.headerSubtext?.simpleText ?? "",

        message:parseRuns(r.message),

        time:r.timestampText?.simpleText ?? "",

        badges:r.authorBadges ?? []

    };

}

function parseGiftPurchase(r){

    return{

        type:"gift",

        author:r.authorName?.simpleText ?? "",

        icon:r.authorPhoto?.thumbnails?.at(-1)?.url ?? "",

        header:r.header?.simpleText ?? "",

        message:r.primaryText?.runs?.map(v=>v.text).join("") ?? "",

        time:r.timestampText?.simpleText ?? ""

    };

}

function parseGiftReceive(r){

    return{

        type:"giftReceive",

        author:r.authorName?.simpleText ?? "",

        icon:r.authorPhoto?.thumbnails?.at(-1)?.url ?? "",

        message:r.message?.runs?.map(v=>v.text).join("") ?? "",

        time:r.timestampText?.simpleText ?? ""

    };

}

.chat.superchat{

    background:#00b8d4;
    color:white;

}

.chat.membership{

    background:#2e7d32;
    color:white;

}

.chat.gift{

    background:#7b1fa2;
    color:white;

}

.chat.giftReceive{

    background:#8e24aa;
    color:white;

}
