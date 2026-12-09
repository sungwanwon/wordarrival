"use strict";
const byId = id => document.getElementById(id);
const files = new Map();
let revision = 0;

async function catalog(name) {
    if (!files.has(name)) {
        files.set(name, fetch("./share-v1/" + name + "?v=1.1.0-28").then(response => {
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
    const match = /^#1\.([0-9a-f]{12})\.([mc])((?:\.[0-9a-f]{12}){2,4})$/.exec(location.hash);
    const invalid = "이 문제 링크를 확인할 수 없어요. 보낸 사람에게 링크 전체를 다시 받아주세요.";
    if (!match) return showError(invalid);
    const [, key, mode, suffix] = match;
    // Resolve a shared question from a released app to its revised bilingual content.
    if (suffix.slice(1).split(".").length === 4) {
        try {
            const revisions = await catalog("updated-" + key[0] + ".json");
            if (current !== revision) return;
            const entry = revisions[key];
            if (entry) {
                const hashes = suffix.slice(1).split(".");
                const expected = mode === "m" ? entry[2][0] : entry[3];
                const correct = hashes.indexOf(expected);
                if (correct !== -1 && new Set(hashes).size === 4) {
                    const order = hashes.map((hash, index) => index === correct ? 0 :
                        (mode === "m" ? entry[2].indexOf(hash) : -1));
                    const remaining = [1, 2, 3].filter(index => !order.includes(index));
                    const slots = order.map(index => index < 0 ? remaining.shift() : index).join("");
                    location.replace("./review.html#" + (mode === "m" ? "2." + entry[0] : "1." + entry[1]) + "." + slots);
                    return;
                }
            }
        } catch {
            // Older catalogs remain usable when an update catalog is unavailable.
        }
    }
    let shard, labels;
    try {
        [shard, labels] = await Promise.all([catalog("q-" + key[0] + ".json"), catalog("choices.json")]);
    } catch {
        if (current === revision) showError("문제를 불러오지 못했어요. 인터넷 연결을 확인하고 새로고침해 주세요.");
        return;
    }
    if (current !== revision) return;
    let row = shard[key];
    let oldMeaning;
    if (!row) {
        try {
            const alias = (await catalog("aliases.json"))[key];
            if (alias) {
                row = (await catalog("q-" + alias[1][0] + ".json"))[alias[1]];
                oldMeaning = alias[2];
            }
        } catch {
            if (current === revision) showError("문제를 불러오지 못했어요. 새로고침해 주세요.");
            return;
        }
        if (current !== revision) return;
    }
    const originalOptions = suffix.slice(1).split(".").map(id => labels[id]);
    const options = oldMeaning && row && mode === "m"
        ? [...new Set(originalOptions.map(label => label === oldMeaning ? row[1] : label))]
        : originalOptions;
    if (!row) return showError("이 링크의 문제를 찾을 수 없어요. 1.1.0에서 단어장이 바뀌었어요. 앱에서 최신 문제를 다시 공유해 주세요.");
    if (options.some(text => typeof text !== "string") || new Set(options).size !== options.length) return showError(invalid);
    const [word, meaning, sentence, translation, blank, sourceId, sourceIndex] = row;
    const cloze = mode === "c";
    const expected = cloze ? word : meaning;
    if (!options.includes(expected) || (cloze && !blank)) return showError(invalid);

    byId("term").textContent = cloze ? meaning : word;
    byId("term").lang = cloze ? "ko" : "en";
    byId("sentence").textContent = cloze ? blank : sentence;
    byId("instruction").textContent = cloze ? "빈칸에 들어갈 단어를 고르세요." : "이 문장에서 쓰인 뜻을 고르세요.";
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
            byId("feedback").textContent = option === expected ? "맞혔어요!" : "정답은 ‘" + expected + "’입니다.";
            byId("meaning").textContent = word + " · " + meaning;
            byId("sentence").textContent = sentence;
            byId("translation").textContent = translation;
            byId("result").hidden = byId("actions").hidden = false;
            byId("feedback").focus();
            byId("credits").href = "./share-v1/credits.html?word=" + encodeURIComponent(sourceId) + "&example=" + sourceIndex;
        };
        byId("options").append(button);
    }
    byId("quiz").hidden = false;
    byId("status").hidden = true;
}

byId("send").onclick = async () => {
    const url = "https://wordarrival.co.kr/q.html" + location.hash;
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
