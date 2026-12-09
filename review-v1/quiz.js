"use strict";
const byId = id => document.getElementById(id);
const files = new Map();
let revision = 0;

async function catalog(name) {
    if (!files.has(name)) {
        files.set(name, fetch("./review-v1/" + name + "?v=c8f9d68076").then(response => {
            if (!response.ok) throw new Error("catalog");
            return response.json();
        }).catch(error => {
            files.delete(name);
            throw error;
        }));
    }
    return files.get(name);
}

function showError(message) {
    byId("status").textContent = message;
    byId("status").hidden = false;
    byId("home").hidden = false;
}

async function openQuestion() {
    const current = ++revision;
    for (const id of ["quiz", "result", "actions", "home", "manual"]) byId(id).hidden = true;
    byId("copied").textContent = "";
    byId("credits").href = "./share-v1/credits.html";
    byId("options").replaceChildren();
    byId("status").hidden = false;
    byId("status").textContent = "친구가 보낸 문제를 여는 중이에요.";
    const match = /^#([12])\.([0-9a-f]{12})\.([0-3]{4})$/.exec(location.hash);
    const invalid = "링크를 확인할 수 없어요. 보낸 사람에게 전체 링크를 다시 받아주세요.";
    if (!match || new Set(match[3]).size !== 4) return showError(invalid);
    const [, mode, key, order] = match;
    const cloze = mode === "1";
    let shard;
    try {
        shard = await catalog((cloze ? "q-" : "m-") + key[0] + ".json");
    } catch {
        if (current === revision) showError("문제를 불러오지 못했어요. 연결을 확인하고 새로고침해 주세요.");
        return;
    }
    if (current !== revision) return;
    if (!shard[key]) return showError(invalid);
    const [prompt, expected, translation, distractors, word, meaning] = shard[key];
    const choices = [expected, ...distractors];
    const options = Array.from(order, index => choices[Number(index)]);
    const sentence = cloze ? prompt.replace("____", () => expected) : prompt;
    byId("term").textContent = cloze ? "예문으로 복습" : word;
    byId("term").lang = cloze ? "ko" : "en";
    byId("sentence").textContent = prompt;
    byId("instruction").textContent = cloze ? "빈칸에 들어갈 표현을 고르세요." : "문장에서 쓰인 뜻을 고르세요.";
    let answered = false;
    for (const option of options) {
        const button = document.createElement("button");
        button.type = "button";
        button.lang = cloze ? "en" : "ko";
        button.textContent = option;
        button.onclick = () => {
            if (answered) return;
            answered = true;
            for (const b of byId("options").children) {
                b.disabled = true;
                if (b.textContent === expected) {
                    b.classList.add("right");
                    b.textContent = "✓ " + expected;
                } else if (b === button) {
                    b.classList.add("miss");
                    b.textContent = "× " + option;
                }
            }
            byId("feedback").textContent = option === expected ? "맞혔어요!" : "정답은 ‘" + expected + "’예요.";
            byId("meaning").textContent = word + " · " + meaning;
            byId("sentence").textContent = sentence;
            byId("translation").textContent = translation;
            byId("result").hidden = byId("actions").hidden = false;
            byId("feedback").focus();
            byId("credits").href = "./share-v1/credits.html";
        };
        byId("options").append(button);
    }
    byId("quiz").hidden = false;
    byId("status").hidden = true;
}

byId("send").onclick = async () => {
    const url = "https://wordarrival.co.kr/review.html" + location.hash;
    if (navigator.share) {
        try {
            await navigator.share({title:"단어 한 문제 도착했어요", url});
            return;
        } catch (error) {
            if (error.name === "AbortError") return;
        }
    }
    try {
        await navigator.clipboard.writeText(url);
        byId("copied").textContent = "링크를 복사했어요. 대화창에 붙여넣으세요.";
    } catch {
        byId("copied").textContent = "아래 링크를 선택해 복사하세요.";
        const field = byId("manual");
        field.hidden = false;
        field.value = url;
        field.focus();
        field.select();
    }
};
window.addEventListener("hashchange", openQuestion);
openQuestion();
