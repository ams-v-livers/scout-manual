
/* ========================================
   運営用設定

   各種URLはここから変更してください。
   未設定の項目は空欄のままでOKです。

   ※ 公開サイトに非公開リンクを
      埋め込まないようにしてください。
======================================== */

const CONFIG = {

    // Gmailアカウント作成
    gmailUrl: "https://accounts.google.com/signup",

    // TikTok LIVE バックステージ
    backstageUrl: "",

    // しゅりプロ公式TikTok
    officialUrl: "",

    // 選択用アイコン素材
    iconUrl: "",

    // スカウト送信履歴・重複確認
    historyUrl: "",

    // 日次実績管理シート
    reportUrl: "",

    // 検索タグ参考シート
    tagUrl: "",

    // スカウトDM文面参考
    templateUrl: "",

    // 返信文参考シート
    replyUrl: "",

    // 面談用Google Meet
    meetAUrl: "",
    meetBUrl: "",
    meetBackupUrl: "",

    // Discord業務用チャンネル
    discordUrl: ""

};


/* ========================================
   各種リンク一覧
======================================== */

const RESOURCES = [

    {
        key: "backstageUrl",
        label: "TikTok LIVE バックステージ"
    },

    {
        key: "officialUrl",
        label: "しゅりプロ公式TikTok"
    },

    {
        key: "iconUrl",
        label: "選択用アイコン素材"
    },

    {
        key: "historyUrl",
        label: "スカウト送信履歴・重複確認シート"
    },

    {
        key: "reportUrl",
        label: "日次実績管理シート"
    },

    {
        key: "tagUrl",
        label: "検索タグ参考シート"
    },

    {
        key: "templateUrl",
        label: "スカウトDM文面参考"
    },

    {
        key: "replyUrl",
        label: "返信文参考シート"
    },

    {
        key: "meetAUrl",
        label: "Google Meet / 担当者 A"
    },

    {
        key: "meetBUrl",
        label: "Google Meet / 担当者 B"
    },

    {
        key: "meetBackupUrl",
        label: "Google Meet / 予備リンク"
    },

    {
        key: "discordUrl",
        label: "Discord業務用チャンネル"
    }

];


/* ========================================
   リンク一覧の自動生成
======================================== */

function createResources() {

    const resourceList =
        document.getElementById("resourceList");

    if (!resourceList) return;

    RESOURCES.forEach(item => {

        const row = document.createElement("div");
        row.className = "linkrow";

        const title = document.createElement("strong");
        title.textContent = item.label;

        const link = document.createElement("span");
        link.dataset.link = item.key;
        link.dataset.label = "リンクを開く";

        row.append(title, link);

        resourceList.appendChild(row);

    });

}


/* ========================================
   URL設定・リンク反映
======================================== */

function setupLinks() {

    const elements =
        document.querySelectorAll("[data-link]");

    elements.forEach(element => {

        const key = element.dataset.link;
        const label = element.dataset.label || "リンクを開く";

        const url = CONFIG[key];

        let newElement;

        try {

            const validUrl = new URL(url);

            if (validUrl.protocol !== "https:") {
                throw new Error("Invalid URL");
            }

            newElement = document.createElement("a");

            newElement.href = validUrl.href;
            newElement.target = "_blank";
            newElement.rel = "noopener noreferrer";

            newElement.textContent = label;

        } catch {

            newElement = document.createElement("span");

            newElement.textContent =
                label + "（未設定）";

            newElement.setAttribute(
                "aria-disabled",
                "true"
            );

        }

        newElement.className = "linkbtn";

        element.replaceWith(newElement);

    });

}


/* ========================================
   コピーボタン
======================================== */

async function copyText(value) {

    if (
        navigator.clipboard &&
        window.isSecureContext
    ) {

        await navigator.clipboard.writeText(value);

        return;

    }

    const textarea =
        document.createElement("textarea");

    textarea.value = value;

    textarea.style.position = "fixed";
    textarea.style.opacity = "0";

    document.body.appendChild(textarea);

    textarea.select();

    const success = document.execCommand("copy");

    textarea.remove();

    if (!success) {
        throw new Error("Copy failed");
    }

}


function setupCopyButtons() {

    const buttons =
        document.querySelectorAll("[data-copy]");

    buttons.forEach(button => {

        button.addEventListener("click", async () => {

            const target =
                document.getElementById(button.dataset.copy);

            const status =
                button.nextElementSibling;

            if (!target) return;

            try {

                await copyText(target.textContent);

                if (status) {
                    status.textContent = "コピーしました ✓";
                }

            } catch {

                if (status) {
                    status.textContent =
                        "コピーできませんでした。本文を選択してコピーしてください。";
                }

            }

            setTimeout(() => {

                if (status) {
                    status.textContent = "";
                }

            }, 3000);

        });

    });

}


/* ========================================
   マニュアル内検索
======================================== */

function setupSearch() {

    const search =
        document.getElementById("search");

    const noresult =
        document.getElementById("noresult");

    const sections =
        document.querySelectorAll("main section");

    const hero =
        document.getElementById("start");

    if (!search) return;

    search.addEventListener("input", () => {

        const keyword =
            search.value.trim().toLowerCase();

        let resultCount = 0;

        sections.forEach(section => {

            const text =
                section.textContent.toLowerCase();

            const matched =
                keyword === "" ||
                text.includes(keyword);

            section.hidden = !matched;

            if (matched) {
                resultCount++;
            }

        });

        if (hero) {
            hero.hidden = keyword !== "";
        }

        if (noresult) {
            noresult.hidden = resultCount > 0;
        }

    });

    const navigationLinks =
        document.querySelectorAll(
            ".sidebar nav a, .flowcards a"
        );

    navigationLinks.forEach(link => {

        link.addEventListener("click", () => {

            if (search.value !== "") {

                search.value = "";

                search.dispatchEvent(
                    new Event("input")
                );

            }

        });

    });

}


/* ========================================
   初回業務チェックリスト
======================================== */

const CHECKLIST = [

    "業務委託契約を締結した",

    "業務用メールアドレスを運営へ共有した",

    "希望ユーザーID・アカウント名を運営へ共有した",

    "マネージャーアカウント・バックステージの登録が完了した",

    "指定アイコン・自己紹介文・公式アカウントのフォローを設定した",

    "Discordサーバーに参加し、ルール・ロールを確認した",

    "検索タグ・対象判定・重複確認の方法を確認した",

    "スカウトDM文面・送信アカウントリンクの記録方法を確認した",

    "日次実績の入力方法を確認した",

    "返信文参考・面談時の対応方法を確認した"

];

const STORAGE_KEY =
    "schritt-scout-manual-checklist-v2";


function setupChecklist() {

    const container =
        document.getElementById("checks");

    const progress =
        document.getElementById("progress");

    const progressText =
        document.getElementById("progressText");

    const resetButton =
        document.getElementById("reset");

    if (!container || !progress || !progressText) {
        return;
    }

    let savedState = [];

    try {

        savedState = JSON.parse(
            localStorage.getItem(STORAGE_KEY) || "[]"
        );

        if (!Array.isArray(savedState)) {
            savedState = [];
        }

    } catch {

        savedState = [];

    }


    function updateProgress() {

        const inputs = [
            ...container.querySelectorAll(
                'input[type="checkbox"]'
            )
        ];

        const completed =
            inputs.filter(input => input.checked).length;

        progress.max = CHECKLIST.length;
        progress.value = completed;

        progressText.textContent =
            completed + " / " +
            CHECKLIST.length + " 完了";

        if (completed === CHECKLIST.length) {

            progressText.textContent =
                "すべての確認項目が完了しました ✓";

        }

        try {

            localStorage.setItem(

                STORAGE_KEY,

                JSON.stringify(
                    inputs.map(input => input.checked)
                )

            );

        } catch {

            // 保存できない環境でも操作は可能

        }

    }


    CHECKLIST.forEach((item, index) => {

        const label =
            document.createElement("label");

        label.className = "check";

        const input =
            document.createElement("input");

        input.type = "checkbox";

        input.checked =
            Boolean(savedState[index]);

        input.addEventListener(
            "change",
            updateProgress
        );

        const text =
            document.createElement("span");

        text.textContent = item;

        label.append(input, text);

        container.appendChild(label);

    });


    if (resetButton) {

        resetButton.addEventListener("click", () => {

            const confirmed = window.confirm(
                "チェックリストをリセットしますか？"
            );

            if (!confirmed) return;

            container
                .querySelectorAll('input[type="checkbox"]')
                .forEach(input => {

                    input.checked = false;

                });

            updateProgress();

        });

    }

    updateProgress();

}


/* ========================================
   閲覧中のメニューを強調
======================================== */

function setupActiveNavigation() {

    const links =
        document.querySelectorAll(".sidebar nav a");

    const targets =
        document.querySelectorAll(
            "main section, #start"
        );

    function updateNavigation() {

        let current = "start";

        targets.forEach(section => {

            if (section.hidden) return;

            const rect =
                section.getBoundingClientRect();

            if (rect.top <= 150) {
                current = section.id;
            }

        });

        links.forEach(link => {

            const isActive =
                link.getAttribute("href") ===
                "#" + current;

            link.classList.toggle(
                "active",
                isActive
            );

            if (isActive) {

                link.setAttribute(
                    "aria-current",
                    "location"
                );

            } else {

                link.removeAttribute("aria-current");

            }

        });

    }

    window.addEventListener(
        "scroll",
        updateNavigation,
        { passive: true }
    );

    updateNavigation();

}


/* ========================================
   ページ上部へ戻る
======================================== */

function setupBackToTop() {

    const button =
        document.getElementById("backToTop");

    if (!button) return;

    function updateButton() {

        button.hidden =
            window.scrollY < 400;

    }

    window.addEventListener(
        "scroll",
        updateButton,
        { passive: true }
    );

    button.addEventListener("click", () => {

        const reduceMotion =
            window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches;

        window.scrollTo({

            top: 0,

            behavior: reduceMotion
                ? "auto"
                : "smooth"

        });

    });

    updateButton();

}


/* ========================================
   初期化
======================================== */


/* ========================================
   表示モード切替・ブラウザー内保存
======================================== */

function setupThemeToggle() {
    const root = document.documentElement;
    const button = document.getElementById("themeToggle");
    const icon = document.getElementById("themeIcon");
    const label = document.getElementById("themeText");
    if (!button || !icon || !label) return;

    const key = "schritt-scout-manual-theme";
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    let preference = null;

    try {
        const saved = localStorage.getItem(key);
        if (saved === "light" || saved === "dark") preference = saved;
    } catch {}

    function applyTheme(theme) {
        root.dataset.theme = theme;
        const dark = theme === "dark";
        icon.textContent = dark ? "☀" : "☾";
        label.textContent = dark ? "ライトモード" : "ダークモード";
        button.setAttribute("aria-label", label.textContent + "に切り替える");
    }

    applyTheme(preference || (media.matches ? "dark" : "light"));
    button.hidden = false;

    button.addEventListener("click", () => {
        preference = root.dataset.theme === "dark" ? "light" : "dark";
        applyTheme(preference);
        try {
            localStorage.setItem(key, preference);
        } catch {
            // 保存できない環境でも、現在のページでは切り替え可能
        }
    });

    const handleSystemChange = event => {
        if (!preference) applyTheme(event.matches ? "dark" : "light");
    };

    if (typeof media.addEventListener === "function") {
        media.addEventListener("change", handleSystemChange);
    } else if (typeof media.addListener === "function") {
        media.addListener(handleSystemChange);
    }
}

document.addEventListener("DOMContentLoaded", () => {

    setupThemeToggle();

    createResources();

    setupLinks();

    setupCopyButtons();

    setupSearch();

    setupChecklist();

    setupActiveNavigation();

    setupBackToTop();

});
