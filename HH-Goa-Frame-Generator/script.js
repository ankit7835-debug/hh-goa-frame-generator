/* =========================================================
   HH GOA 2026 — BUILDER ID GENERATOR
   FRONTEND VERSION
   ========================================================= */


/* ---------- config ---------- */

const API_BASE = "";

const COLORS = {
    green: "#0f3d2e",
    greenMid: "#123528",
    bgDark: "#050d0a",
    pink: "#ff2e88",
    cream: "#EEF5EF",
    gold: "#ffd166",
    ink: "#0a1a14"
};


/* ---------- state ---------- */

let mode = "solo";

let soloPhoto = null;

const teamPhotos = [
    null,
    null,
    null,
    null
];


/* =========================================================
   BUILDER CLASS GENERATOR
   ========================================================= */

const ADJ = [
    "Quantum",
    "Midnight",
    "Rogue",
    "Neon",
    "Cosmic",
    "Feral",
    "Silent",
    "Turbo",
    "Crimson",
    "Glitch",
    "Astro",
    "Velvet"
];


const NOUNS_BY_STACK = {

    block: [
        "Chain Alchemist",
        "Ledger Smith",
        "Contract Whisperer"
    ],

    react: [
        "Component Sorcerer",
        "Render Wizard",
        "Hook Bender"
    ],

    ai: [
        "Prompt Shaman",
        "Model Tamer",
        "Neural Architect"
    ],

    node: [
        "Backend Ronin",
        "Endpoint Ranger",
        "Server Sherpa"
    ],

    design: [
        "Pixel Alchemist",
        "Interface Bard",
        "Visual Architect"
    ],

    default: [
        "Builder Class Prime",
        "Full Stack Nomad",
        "Code Corsair"
    ]
};


function generateBuilderClass(stack) {

    const s = (stack || "").toLowerCase();

    let pool = NOUNS_BY_STACK.default;


    if (
        s.includes("chain") ||
        s.includes("solidity") ||
        s.includes("web3") ||
        s.includes("block")
    ) {

        pool = NOUNS_BY_STACK.block;

    }

    else if (
        s.includes("react") ||
        s.includes("frontend") ||
        s.includes("vue")
    ) {

        pool = NOUNS_BY_STACK.react;

    }

    else if (
        s.includes("ai") ||
        s.includes("ml") ||
        s.includes("gpt") ||
        s.includes("llm")
    ) {

        pool = NOUNS_BY_STACK.ai;

    }

    else if (
        s.includes("node") ||
        s.includes("backend") ||
        s.includes("api")
    ) {

        pool = NOUNS_BY_STACK.node;

    }

    else if (
        s.includes("design") ||
        s.includes("figma") ||
        s.includes("ui")
    ) {

        pool = NOUNS_BY_STACK.design;

    }


    const adj =
        ADJ[Math.floor(Math.random() * ADJ.length)];


    const noun =
        pool[Math.floor(Math.random() * pool.length)];


    return `${adj} ${noun}`;
}


/* =========================================================
   CANVAS
   ========================================================= */

const canvas =
    document.getElementById("cardCanvas");

const ctx =
    canvas.getContext("2d");


const W =
    canvas.width;

const H =
    canvas.height;


/* =========================================================
   ROUND RECTANGLE
   ========================================================= */

function roundRect(
    c,
    x,
    y,
    w,
    h,
    r
) {

    c.beginPath();

    c.moveTo(
        x + r,
        y
    );

    c.arcTo(
        x + w,
        y,
        x + w,
        y + h,
        r
    );

    c.arcTo(
        x + w,
        y + h,
        x,
        y + h,
        r
    );

    c.arcTo(
        x,
        y + h,
        x,
        y,
        r
    );

    c.arcTo(
        x,
        y,
        x + w,
        y,
        r
    );

    c.closePath();
}


/* =========================================================
   BACKGROUND
   ========================================================= */

function drawBackground() {

    const g =
        ctx.createRadialGradient(
            W * 0.3,
            H * 0.15,
            80,
            W * 0.5,
            H * 0.5,
            H * 0.9
        );


    g.addColorStop(
        0,
        COLORS.greenMid
    );

    g.addColorStop(
        1,
        COLORS.bgDark
    );


    ctx.fillStyle = g;

    ctx.fillRect(
        0,
        0,
        W,
        H
    );


    ctx.save();

    ctx.strokeStyle =
        "rgba(255,46,136,.06)";

    ctx.lineWidth = 2;


    for (
        let x = 0;
        x < W;
        x += 54
    ) {

        ctx.beginPath();

        ctx.moveTo(x, 0);

        ctx.lineTo(x, H);

        ctx.stroke();

    }


    for (
        let y = 0;
        y < H;
        y += 54
    ) {

        ctx.beginPath();

        ctx.moveTo(0, y);

        ctx.lineTo(W, y);

        ctx.stroke();

    }


    ctx.restore();


    const v =
        ctx.createRadialGradient(
            W / 2,
            H / 2,
            H * 0.35,
            W / 2,
            H / 2,
            H * 0.75
        );


    v.addColorStop(
        0,
        "rgba(0,0,0,0)"
    );

    v.addColorStop(
        1,
        "rgba(0,0,0,0.45)"
    );


    ctx.fillStyle = v;

    ctx.fillRect(
        0,
        0,
        W,
        H
    );
}


/* =========================================================
   HEADER
   ========================================================= */

function drawHeaderText() {

    ctx.fillStyle =
        COLORS.pink;

    ctx.font =
        "600 26px 'JetBrains Mono', monospace";

    ctx.textAlign =
        "center";


    ctx.shadowColor =
        "rgba(255,46,136,.6)";

    ctx.shadowBlur = 18;


    ctx.fillText(
        "HACKER HOUSE · GOA 2026",
        W / 2,
        90
    );


    ctx.shadowBlur = 0;


    ctx.fillStyle =
        COLORS.cream;

    ctx.font =
        "italic 700 46px 'Fraunces', serif";


    ctx.fillText(
        "#FrameInGoa",
        W / 2,
        145
    );
}


/* =========================================================
   CIRCLE CLIP
   ========================================================= */

function clipCircle(
    cx,
    cy,
    r
) {

    ctx.save();

    ctx.beginPath();

    ctx.arc(
        cx,
        cy,
        r,
        0,
        Math.PI * 2
    );

    ctx.clip();
}


/* =========================================================
   DASHED RING
   ========================================================= */

function drawDashedRing(
    cx,
    cy,
    r
) {

    ctx.save();

    ctx.setLineDash([
        14,
        10
    ]);

    ctx.lineWidth = 5;

    ctx.strokeStyle =
        COLORS.pink;


    ctx.shadowColor =
        "rgba(255,46,136,.5)";

    ctx.shadowBlur = 24;


    ctx.beginPath();

    ctx.arc(
        cx,
        cy,
        r + 22,
        0,
        Math.PI * 2
    );

    ctx.stroke();

    ctx.restore();
}


/* =========================================================
   AUTO COVER IMAGE
   ========================================================= */

function drawImageCover(
    img,
    x,
    y,
    w,
    h
) {

    const imageRatio =
        img.width / img.height;

    const targetRatio =
        w / h;


    let sx;
    let sy;
    let sw;
    let sh;


    if (
        imageRatio >
        targetRatio
    ) {

        sh =
            img.height;

        sw =
            sh * targetRatio;

        sx =
            (img.width - sw) / 2;

        sy = 0;

    }

    else {

        sw =
            img.width;

        sh =
            sw / targetRatio;

        sx = 0;

        sy =
            (img.height - sh) / 2;

    }


    ctx.drawImage(
        img,
        sx,
        sy,
        sw,
        sh,
        x,
        y,
        w,
        h
    );
}


/* =========================================================
   PALM BADGE
   ========================================================= */

function drawPalmBadge(
    cx,
    cy,
    r
) {

    const bx =
        cx + r * 0.68;

    const by =
        cy - r * 0.72;


    ctx.beginPath();

    ctx.arc(
        bx,
        by,
        38,
        0,
        Math.PI * 2
    );


    ctx.fillStyle =
        COLORS.gold;


    ctx.shadowColor =
        "rgba(255,209,102,.6)";

    ctx.shadowBlur = 22;


    ctx.fill();

    ctx.shadowBlur = 0;


    ctx.font =
        "34px serif";

    ctx.textAlign =
        "center";

    ctx.textBaseline =
        "middle";


    ctx.fillText(
        "🌴",
        bx,
        by + 2
    );


    ctx.textBaseline =
        "alphabetic";
}


/* =========================================================
   ID TAG
   ========================================================= */

function drawIdTag(
    name,
    stack,
    builderClass
) {

    const tw = 560;

    const th = 190;

    const tx =
        W / 2 - tw / 2;

    const ty =
        H - 320;


    ctx.save();


    ctx.translate(
        tx + tw / 2,
        ty + th / 2
    );


    ctx.rotate(
        -4 * Math.PI / 180
    );


    ctx.translate(
        -(tx + tw / 2),
        -(ty + th / 2)
    );


    roundRect(
        ctx,
        tx,
        ty,
        tw,
        th,
        20
    );


    ctx.fillStyle =
        COLORS.cream;


    ctx.shadowColor =
        "rgba(0,0,0,.5)";

    ctx.shadowBlur = 34;

    ctx.shadowOffsetY = 16;


    ctx.fill();


    ctx.shadowColor =
        "transparent";


    ctx.fillStyle =
        COLORS.pink;

    ctx.font =
        "700 15px 'JetBrains Mono', monospace";

    ctx.textAlign =
        "left";


    ctx.fillText(
        "BUILDER ID",
        tx + 30,
        ty + 42
    );


    ctx.fillStyle =
        COLORS.ink;

    ctx.font =
        "700 34px 'Fraunces', serif";


    ctx.fillText(
        truncate(
            name || "Your Name",
            26
        ),
        tx + 30,
        ty + 88
    );


    ctx.font =
        "500 18px 'Inter', sans-serif";

    ctx.fillStyle =
        "rgba(10,26,20,.7)";


    ctx.fillText(
        truncate(
            stack || "Full Stack Builder",
            40
        ),
        tx + 30,
        ty + 120
    );


    ctx.font =
        "600 16px 'JetBrains Mono', monospace";

    ctx.fillStyle =
        COLORS.green;


    ctx.fillText(
        builderClass,
        tx + 30,
        ty + 158
    );


    ctx.restore();
}


/* =========================================================
   TEXT TRUNCATION
   ========================================================= */

function truncate(
    text,
    maxLength
) {

    return text.length > maxLength
        ? text.slice(0, maxLength - 1) + "…"
        : text;
}


/* =========================================================
   FOOTER
   ========================================================= */

function drawFooter() {

    ctx.fillStyle =
        "rgba(238,245,239,.5)";

    ctx.font =
        "500 16px 'JetBrains Mono', monospace";

    ctx.textAlign =
        "center";


    ctx.fillText(
        "Generated at HH Goa 2026",
        W / 2,
        H - 40
    );
}


/* =========================================================
   BUILDER CLASS STATE
   ========================================================= */

let currentBuilderClass = "";

let lastStack = "";


/* =========================================================
   PREMIUM SOLO / PERSONAL FRAME
========================================================= */

function renderSolo() {

    drawBackground();
    drawHeaderText();

    const cx = W / 2;
    const cy = H * 0.42;
    const r = 270;

    /* Outer futuristic glow */

    ctx.save();

    ctx.shadowColor = "rgba(255,35,132,.65)";
    ctx.shadowBlur = 35;

    ctx.strokeStyle = COLORS.pink;
    ctx.lineWidth = 8;

    ctx.setLineDash([22, 12]);

    ctx.beginPath();

    ctx.arc(
        cx,
        cy,
        r + 30,
        0,
        Math.PI * 2
    );

    ctx.stroke();

    ctx.restore();


    /* Inner cyan ring */

    ctx.save();

    ctx.strokeStyle =
        "rgba(18,230,200,.9)";

    ctx.lineWidth = 4;

    ctx.setLineDash([]);

    ctx.beginPath();

    ctx.arc(
        cx,
        cy,
        r + 8,
        0,
        Math.PI * 2
    );

    ctx.stroke();

    ctx.restore();


    /* Photo */

    ctx.save();

    clipCircle(
        cx,
        cy,
        r
    );


    if (soloPhoto) {

        drawImageCover(
            soloPhoto,
            cx - r,
            cy - r,
            r * 2,
            r * 2
        );

    }

    else {

        const gradient =
            ctx.createRadialGradient(
                cx,
                cy,
                20,
                cx,
                cy,
                r
            );

        gradient.addColorStop(
            0,
            COLORS.greenMid
        );

        gradient.addColorStop(
            1,
            COLORS.green
        );

        ctx.fillStyle =
            gradient;

        ctx.fillRect(
            cx - r,
            cy - r,
            r * 2,
            r * 2
        );


        ctx.fillStyle =
            COLORS.cream;

        ctx.textAlign =
            "center";

        ctx.font =
            "700 25px 'JetBrains Mono', monospace";

        ctx.fillText(
            "YOUR PHOTO",
            cx,
            cy
        );

    }

    ctx.restore();


    /* Photo inner border */

    ctx.strokeStyle =
        "rgba(255,255,255,.28)";

    ctx.lineWidth = 3;

    ctx.beginPath();

    ctx.arc(
        cx,
        cy,
        r - 5,
        0,
        Math.PI * 2
    );

    ctx.stroke();


    /* Goa palm badge */

    drawPalmBadge(
        cx,
        cy,
        r
    );


    /* Futuristic side markers */

    ctx.save();

    ctx.textAlign =
        "left";

    ctx.fillStyle =
        COLORS.pink;

    ctx.font =
        "700 18px 'JetBrains Mono', monospace";

    ctx.fillText(
        "</>",
        75,
        cy - 120
    );


    ctx.fillStyle =
        COLORS.cream;

    ctx.font =
        "600 15px 'JetBrains Mono', monospace";

    ctx.fillText(
        "BUILD",
        75,
        cy - 88
    );


    ctx.fillStyle =
        COLORS.pink;

    ctx.fillText(
        "🚀",
        75,
        cy + 5
    );


    ctx.fillStyle =
        COLORS.cream;

    ctx.fillText(
        "SHIP",
        75,
        cy + 38
    );


    ctx.fillStyle =
        COLORS.pink;

    ctx.fillText(
        "◎",
        75,
        cy + 130
    );


    ctx.fillStyle =
        COLORS.cream;

    ctx.fillText(
        "IMPACT",
        75,
        cy + 163
    );


    ctx.restore();


    /* Right vertical identity */

    ctx.save();

    ctx.translate(
        W - 65,
        cy + 110
    );

    ctx.rotate(
        -Math.PI / 2
    );

    ctx.fillStyle =
        COLORS.cyan ||
        "#12e6c8";

    ctx.font =
        "600 14px 'JetBrains Mono', monospace";

    ctx.textAlign =
        "left";

    ctx.fillText(
        "I BUILT FOR THE UNBUILT",
        0,
        0
    );

    ctx.restore();


    /* Personal ID */

    const name =
        document.getElementById(
            "nameInput"
        ).value ||
        "YOUR NAME";


    const stack =
        document.getElementById(
            "stackInput"
        ).value ||
        "FULL STACK BUILDER";


    drawIdTag(
        name,
        stack,
        currentBuilderClass
    );


    drawFooter();

}

/* =========================================================
   PREMIUM TEAM FRAME
========================================================= */

function renderTeam() {

    drawBackground();
    drawHeaderText();

    const cx = W / 2;
    const cy = H * 0.42;
    const r = 270;


    /* Outer pink ring */

    ctx.save();

    ctx.shadowColor =
        "rgba(255,35,132,.65)";

    ctx.shadowBlur = 35;

    ctx.strokeStyle =
        COLORS.pink;

    ctx.lineWidth = 8;

    ctx.setLineDash([
        22,
        12
    ]);

    ctx.beginPath();

    ctx.arc(
        cx,
        cy,
        r + 30,
        0,
        Math.PI * 2
    );

    ctx.stroke();

    ctx.restore();


    /* Inner cyan ring */

    ctx.save();

    ctx.strokeStyle =
        "rgba(18,230,200,.9)";

    ctx.lineWidth = 4;

    ctx.setLineDash([]);

    ctx.beginPath();

    ctx.arc(
        cx,
        cy,
        r + 8,
        0,
        Math.PI * 2
    );

    ctx.stroke();

    ctx.restore();


    /* Clip team area */

    ctx.save();

    clipCircle(
        cx,
        cy,
        r
    );


    const cols = 2;
    const rows = 2;

    const cellW =
        (r * 2) / cols;

    const cellH =
        (r * 2) / rows;


    /* Team photos */

    for (
        let i = 0;
        i < 4;
        i++
    ) {

        const col =
            i % cols;

        const row =
            Math.floor(
                i / cols
            );


        const x =
            cx -
            r +
            col * cellW;


        const y =
            cy -
            r +
            row * cellH;


        if (teamPhotos[i]) {

            drawImageCover(
                teamPhotos[i],
                x,
                y,
                cellW,
                cellH
            );

        }

        else {

            const emptyGradient =
                ctx.createLinearGradient(
                    x,
                    y,
                    x + cellW,
                    y + cellH
                );


            emptyGradient.addColorStop(
                0,
                row === 0
                    ? COLORS.greenMid
                    : COLORS.green
            );


            emptyGradient.addColorStop(
                1,
                "#04100c"
            );


            ctx.fillStyle =
                emptyGradient;


            ctx.fillRect(
                x,
                y,
                cellW,
                cellH
            );

        }

    }


    /* Center divider */

    ctx.strokeStyle =
        "rgba(255,255,255,.35)";

    ctx.lineWidth = 3;


    ctx.beginPath();

    ctx.moveTo(
        cx - r,
        cy
    );

    ctx.lineTo(
        cx + r,
        cy
    );


    ctx.moveTo(
        cx,
        cy - r
    );

    ctx.lineTo(
        cx,
        cy + r
    );

    ctx.stroke();


    ctx.restore();


    /* Inner photo border */

    ctx.strokeStyle =
        "rgba(255,255,255,.25)";

    ctx.lineWidth = 3;


    ctx.beginPath();

    ctx.arc(
        cx,
        cy,
        r - 5,
        0,
        Math.PI * 2
    );

    ctx.stroke();


    /* Team palm badge */

    drawPalmBadge(
        cx,
        cy,
        r
    );


    /* Team side labels */

    ctx.save();

    ctx.textAlign =
        "left";


    ctx.fillStyle =
        COLORS.pink;

    ctx.font =
        "700 18px 'JetBrains Mono', monospace";


    ctx.fillText(
        "✦",
        75,
        cy - 120
    );


    ctx.fillStyle =
        COLORS.cream;

    ctx.font =
        "600 15px 'JetBrains Mono', monospace";


    ctx.fillText(
        "BUILD",
        75,
        cy - 88
    );


    ctx.fillStyle =
        COLORS.pink;

    ctx.fillText(
        "✦",
        75,
        cy + 5
    );


    ctx.fillStyle =
        COLORS.cream;

    ctx.fillText(
        "TOGETHER",
        75,
        cy + 38
    );


    ctx.fillStyle =
        COLORS.pink;

    ctx.fillText(
        "◎",
        75,
        cy + 130
    );


    ctx.fillStyle =
        COLORS.cream;

    ctx.fillText(
        "IMPACT",
        75,
        cy + 163
    );


    ctx.restore();


    /* Right vertical team identity */

    ctx.save();

    ctx.translate(
        W - 65,
        cy + 110
    );

    ctx.rotate(
        -Math.PI / 2
    );


    ctx.fillStyle =
        COLORS.cyan ||
        "#12e6c8";

    ctx.font =
        "600 14px 'JetBrains Mono', monospace";

    ctx.textAlign =
        "left";


    ctx.fillText(
        "ONE TEAM · ONE IDENTITY",
        0,
        0
    );


    ctx.restore();


    /* Team information */

    const teamName =
        document.getElementById(
            "nameInput"
        ).value ||
        "YOUR TEAM";


    const stack =
        document.getElementById(
            "stackInput"
        ).value ||
        "TEAM BUILDERS";


    drawIdTag(
        teamName,
        stack,
        currentBuilderClass
    );


    drawFooter();

}


/* =========================================================
   SMART RENDER
   ========================================================= */

function smartRender(
    force
) {

    const stack =
        document.getElementById(
            "stackInput"
        ).value;


    if (
        force ||
        stack !== lastStack ||
        !currentBuilderClass
    ) {

        currentBuilderClass =
            generateBuilderClass(
                stack
            ) ||
            "Builder Class Prime";


        lastStack =
            stack;
    }


    const classLabel =
        document.getElementById(
            "builderClassLabel"
        );


    if (classLabel) {

        classLabel.textContent =
            "Class rolled → " +
            currentBuilderClass;
    }


    if (mode === "solo") {

        renderSolo();

    }

    else {

        renderTeam();

    }
}


/* =========================================================
   SOLO PHOTO UPLOAD
   ========================================================= */

document
    .getElementById("photoInput")
    .addEventListener(
        "change",
        event => {

            const file =
                event.target.files[0];


            if (!file) return;


            if (
                !file.type.startsWith(
                    "image/"
                )
            ) {

                alert(
                    "Please upload a valid image."
                );

                return;
            }


            const img =
                new Image();


            img.onload = () => {

                soloPhoto =
                    img;


                smartRender(
                    true
                );
            };


            img.src =
                URL.createObjectURL(
                    file
                );
        }
    );


/* =========================================================
   TEAM PHOTO SLOTS
   ========================================================= */

const teamGrid =
    document.getElementById(
        "teamGrid"
    );


function buildTeamSlots() {

    if (!teamGrid) return;


    teamGrid.innerHTML = "";


    for (
        let i = 0;
        i < 4;
        i++
    ) {

        const slot =
            document.createElement(
                "div"
            );


        slot.className =
            "team-slot";


        slot.innerHTML =
            teamPhotos[i]

                ? `
                    <img
                        src="${teamPhotos[i].src}"
                        alt="Team member ${i + 1}"
                    >

                    <input
                        type="file"
                        accept="image/*"
                        data-i="${i}"
                    >
                  `

                : `
                    <div class="plus">
                        +
                    </div>

                    <input
                        type="file"
                        accept="image/*"
                        data-i="${i}"
                    >
                  `;


        teamGrid.appendChild(
            slot
        );
    }


    teamGrid
        .querySelectorAll("input")
        .forEach(input => {

            input.addEventListener(
                "change",
                event => {

                    const index =
                        Number(
                            event.target.dataset.i
                        );


                    const file =
                        event.target.files[0];


                    if (!file) return;


                    const img =
                        new Image();


                    img.onload = () => {

                        teamPhotos[index] =
                            img;


                        buildTeamSlots();


                        smartRender(
                            true
                        );
                    };


                    img.src =
                        URL.createObjectURL(
                            file
                        );
                }
            );
        });
}


buildTeamSlots();


/* =========================================================
   SOLO MODE
   ========================================================= */

document
    .getElementById("modeSolo")
    .addEventListener(
        "click",
        () => {

            mode =
                "solo";


            document
                .getElementById(
                    "modeSolo"
                )
                .classList
                .add("active");


            document
                .getElementById(
                    "modeTeam"
                )
                .classList
                .remove("active");


            document
                .getElementById(
                    "soloUpload"
                )
                .style
                .display =
                "block";


            document
                .getElementById(
                    "teamUpload"
                )
                .style
                .display =
                "none";


            document
                .getElementById(
                    "teamNameHint"
                )
                .style
                .display =
                "none";


            smartRender(
                true
            );
        }
    );


/* =========================================================
   TEAM MODE
   ========================================================= */

document
    .getElementById("modeTeam")
    .addEventListener(
        "click",
        () => {

            mode =
                "team";


            document
                .getElementById(
                    "modeTeam"
                )
                .classList
                .add("active");


            document
                .getElementById(
                    "modeSolo"
                )
                .classList
                .remove("active");


            document
                .getElementById(
                    "soloUpload"
                )
                .style
                .display =
                "none";


            document
                .getElementById(
                    "teamUpload"
                )
                .style
                .display =
                "block";


            document
                .getElementById(
                    "teamNameHint"
                )
                .style
                .display =
                "inline";


            smartRender(
                true
            );
        }
    );


/* =========================================================
   LIVE INPUT
   ========================================================= */

document
    .getElementById("nameInput")
    .addEventListener(
        "input",
        () => {

            smartRender(
                false
            );
        }
    );


document
    .getElementById("stackInput")
    .addEventListener(
        "input",
        () => {

            smartRender(
                false
            );
        }
    );


/* =========================================================
   3D TILT — PREVIEW CARD
   ========================================================= */

const stage =
    document.querySelector(
        ".card-stage"
    );


if (stage) {

    stage.addEventListener(
        "mousemove",
        event => {

            const rect =
                stage.getBoundingClientRect();


            const px =
                (
                    event.clientX -
                    rect.left
                ) /
                rect.width -
                0.5;


            const py =
                (
                    event.clientY -
                    rect.top
                ) /
                rect.height -
                0.5;


            canvas.style.transform =
                `rotateY(${px * 22}deg)
                 rotateX(${-py * 22}deg)
                 scale(1.03)`;
        }
    );


    stage.addEventListener(
        "mouseleave",
        () => {

            canvas.style.transform =
                "rotateY(0) rotateX(0)";
        }
    );
}


/* =========================================================
   3D TILT — HERO BADGE
   ========================================================= */

const heroStage =
    document.getElementById(
        "heroStage"
    );


const badge3d =
    document.getElementById(
        "badge3d"
    );


if (
    heroStage &&
    badge3d
) {

    heroStage.addEventListener(
        "mousemove",
        event => {

            const rect =
                heroStage.getBoundingClientRect();


            const px =
                (
                    event.clientX -
                    rect.left
                ) /
                rect.width -
                0.5;


            const py =
                (
                    event.clientY -
                    rect.top
                ) /
                rect.height -
                0.5;


            badge3d.style.animationPlayState =
                "paused";


            badge3d.style.transform =
                `rotateY(${px * 40}deg)
                 rotateX(${-py * 30 + 6}deg)`;
        }
    );


    heroStage.addEventListener(
        "mouseleave",
        () => {

            badge3d.style.animationPlayState =
                "running";


            badge3d.style.transform =
                "";
        }
    );
}


/* =========================================================
   DOWNLOAD PNG
   ========================================================= */

document
    .getElementById("downloadBtn")
    .addEventListener(
        "click",
        async () => {

            try {

                const link =
                    document.createElement(
                        "a"
                    );


                link.download =
                    "HH-Goa-2026-Frame.png";


                link.href =
                    canvas.toDataURL(
                        "image/png",
                        1.0
                    );


                document.body.appendChild(
                    link
                );


                link.click();


                document.body.removeChild(
                    link
                );


                setStatus(
                    "Builder Identity downloaded ✓"
                );


                registerParticipation();

            }

            catch (error) {

                console.error(
                    error
                );


                setStatus(
                    "Download failed. Please try again."
                );
            }
        }
    );


/* =========================================================
   SHARE TO X — IMPROVED
   ========================================================= */

document
    .getElementById("shareBtn")
    .addEventListener(
        "click",
        async () => {

            const name =
                document
                    .getElementById(
                        "nameInput"
                    )
                    .value
                    .trim() ||
                "a builder";


            const stack =
                document
                    .getElementById(
                        "stackInput"
                    )
                    .value
                    .trim() ||
                "Builder";


            const text =
                `I just generated my HH Goa 2026 Builder Identity 🚀\n\n` +
                `${name} — ${stack}\n` +
                `Class: ${currentBuilderClass}\n\n` +
                `#FrameInGoa #HHGoa2026`;


            try {

                /* ---------------------------------
                   CREATE PNG FILE
                --------------------------------- */

                const blob =
                    await new Promise(
                        resolve => {

                            canvas.toBlob(
                                resolve,
                                "image/png",
                                1.0
                            );
                        }
                    );


                if (!blob) {

                    throw new Error(
                        "Could not create image."
                    );
                }


                const file =
                    new File(
                        [
                            blob
                        ],
                        "HH-Goa-2026-Builder-Identity.png",
                        {
                            type:
                                "image/png"
                        }
                    );


                /* ---------------------------------
                   NATIVE FILE SHARE

                   Works on supported mobile
                   browsers / devices.
                --------------------------------- */

                if (
                    navigator.share &&
                    navigator.canShare &&
                    navigator.canShare({
                        files: [
                            file
                        ]
                    })
                ) {

                    await navigator.share({

                        title:
                            "HH Goa 2026 Builder Identity",

                        text:
                            text,

                        files: [
                            file
                        ]

                    });


                    setStatus(
                        "Builder Identity shared ✓"
                    );


                    registerShare();


                    return;
                }


                /* ---------------------------------
                   DESKTOP FALLBACK

                   Download image first.
                --------------------------------- */

                const downloadLink =
                    document.createElement(
                        "a"
                    );


                downloadLink.download =
                    "HH-Goa-2026-Builder-Identity.png";


                downloadLink.href =
                    URL.createObjectURL(
                        blob
                    );


                document.body.appendChild(
                    downloadLink
                );


                downloadLink.click();


                document.body.removeChild(
                    downloadLink
                );


                /* ---------------------------------
                   OPEN X COMPOSER
                --------------------------------- */

                const xURL =
                    "https://twitter.com/intent/tweet?text=" +
                    encodeURIComponent(
                        text
                    );


                window.open(
                    xURL,
                    "_blank",
                    "noopener,noreferrer"
                );


                setStatus(
                    "PNG downloaded — attach it to your X post."
                );


                registerShare();

            }

            catch (error) {

                /*
                   User closed the native share
                   sheet. Don't show an error.
                */

                if (
                    error &&
                    error.name ===
                    "AbortError"
                ) {

                    return;
                }


                console.error(
                    "Share error:",
                    error
                );


                /* ---------------------------------
                   FINAL FALLBACK
                --------------------------------- */

                try {

                    const link =
                        document.createElement(
                            "a"
                        );


                    link.download =
                        "HH-Goa-2026-Builder-Identity.png";


                    link.href =
                        canvas.toDataURL(
                            "image/png",
                            1.0
                        );


                    link.click();


                    const xURL =
                        "https://twitter.com/intent/tweet?text=" +
                        encodeURIComponent(
                            text
                        );


                    window.open(
                        xURL,
                        "_blank",
                        "noopener,noreferrer"
                    );


                    setStatus(
                        "Image downloaded — attach it to X."
                    );


                    registerShare();

                }

                catch (fallbackError) {

                    console.error(
                        fallbackError
                    );


                    alert(
                        "Unable to share. Please download the image and upload it to X manually."
                    );
                }
            }
        }
    );


/* =========================================================
   BACKEND — OPTIONAL
   ========================================================= */

async function registerParticipation() {

    const name =
        document
            .getElementById(
                "nameInput"
            )
            .value;


    const stack =
        document
            .getElementById(
                "stackInput"
            )
            .value;


    try {

        if (!API_BASE) {

            throw new Error(
                "No backend configured"
            );
        }


        const response =
            await fetch(
                `${API_BASE}/api/participants`,
                {
                    method:
                        "POST",

                    headers: {
                        "Content-Type":
                            "application/json"
                    },

                    body:
                        JSON.stringify({
                            name,
                            stack,
                            builderClass:
                                currentBuilderClass,
                            mode
                        })
                }
            );


        if (response.ok) {

            setStatus(
                "Saved to the ladder ✓"
            );


            refreshCount();
        }

    }

    catch (error) {

        setStatus(
            "Downloaded — backend is optional for this generator."
        );
    }
}


/* =========================================================
   REGISTER SHARE — OPTIONAL BACKEND
   ========================================================= */

async function registerShare() {

    try {

        if (!API_BASE) {
            return;
        }


        await fetch(
            `${API_BASE}/api/share`,
            {
                method:
                    "POST"
            }
        );


        refreshCount();

    }

    catch (error) {

        // Backend is optional.
    }
}


/* =========================================================
   LEADERBOARD COUNT — OPTIONAL
   ========================================================= */

async function refreshCount() {

    try {

        if (!API_BASE) {
            return;
        }


        const response =
            await fetch(
                `${API_BASE}/api/leaderboard`
            );


        const data =
            await response.json();


        const statCount =
            document.getElementById(
                "statCount"
            );


        if (statCount) {

            statCount.textContent =
                data.total ?? "—";
        }

    }

    catch (error) {

        // Backend unavailable.
    }
}


/* =========================================================
   STATUS
   ========================================================= */

function setStatus(message) {

    const status =
        document.getElementById(
            "statusMsg"
        );


    if (status) {

        status.textContent =
            message;
    }
}


/* =========================================================
   LEADERBOARD BUTTON
   ========================================================= */

const leaderboardButton =
    document.getElementById(
        "viewLeaderboardBtn"
    );


if (leaderboardButton) {

    leaderboardButton.addEventListener(
        "click",
        async () => {

            if (!API_BASE) {

                setStatus(
                    "Live leaderboard requires a backend."
                );


                return;
            }


            try {

                const response =
                    await fetch(
                        `${API_BASE}/api/leaderboard`
                    );


                const data =
                    await response.json();


                const top =
                    data.top || [];


                if (!top.length) {

                    setStatus(
                        "No builders on the ladder yet."
                    );


                    return;
                }


                alert(
                    "Top Builders:\n\n" +

                    top
                        .map(
                            (
                                participant,
                                index
                            ) =>
                                `${index + 1}. ` +
                                `${participant.name} — ` +
                                `${participant.shareCount || 0} shares`
                        )
                        .join(
                            "\n"
                        )
                );

            }

            catch (error) {

                setStatus(
                    "Could not reach leaderboard API."
                );
            }
        }
    );
}


/* =========================================================
   INITIAL RENDER
   ========================================================= */

smartRender(
    true
);


refreshCount();