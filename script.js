"use strict";

const INTRO = [
    { type: "art", rows: boxed("[ thefacebook] boot sequence 1.0") },
    { type: "cmd", test: "ssh admin@kirkland.harvard.edu" },
    { type: "out", text: "password: *******\naccess granted." },
    { type: "art", rows: ["[you]--[proxy]--[kirkland]--[harvard.edu]"] },
    { type: "cmd", text: "wget -r student_photos/ --house=all" },
    { type: "bar" },
    { type: "cmd", text: "./facemash --rate hot_or_not" },
    { type: "out", text: "WARNING: campus network overloaded." },
    { type: "art", rows: [rule("network load critical")] },
    { type: "cmd", text: "./thefacebook --launch 2004-02-04" },
    { type: "out", text: "welcome to thefacebook." },
];

const PEOPLE = [
    {
        initials: "MZ",
        name: "Mark Zuckerberg",
        actor: "Jesse Eisenberg",
        network: "Harvard '06",
        status: "It's complicated",
        interests: "coding, algorithms, building things at 3 a.m.",
        note: "the programmer who turns a dorm-room project into a company",
    },
    {
        initials: "ES",
        name: "Eduardo Saverin",
        actor: "Andrew Garfield",
        network: "Harvard '06",
        status: "in a business relationship",
        interests: "investing, the phoenix club, Mark's success.",
        note: "Co-founder and CFO. his friendship with Mark is the film's heart.",
    },
    {
        initials: "SP",
        name: "Sean Parker",
        actor: "Justin Timberlake",
        network: "Napster alumni",
        status: "Between startups",
        interests: "File sharing, parties, big ideas.",
        note: "Pulls thefacebook towards Sillicon Valley.",
    },
    {
        initials: "WT",
        name: "Cameron & Tyler Winklevoss",
        actor: "Armie Hammer",
        network: "Harvard '04",
        status: "Rowing together",
        interests: "Rowing, final clubs, Harvard Connection.",
        note: "Say the idea was theirs fisrt.",
    },
    {
        initials: "EA",
        name: "Erica Albright",
        actor: "Rooney Mara",
        network: "Boston University",
        status: "Single, done waiting",
        interests: "Honest conversation.",
        note: "Her breakup with Mark in the opening scene sets everything.",
    },
];

const EVENTS = [
    {
        date: "fall 2003",
        title: "The breakup",
        text: "Erica ends her date with Mark in a harvard bar. hw walks how angry and starts blogging.",
    },
    {
        date: "Fall 2003",
        title: "facemash",
        text: "Mark pitches an online network of real profiles. Eduardo puts in $1,000 to get it running.",
    },
    {
        date: "Feb 2004",
        title: "thefacebook launches",
        text: "the site goes live from kirkland house and spreads across Harvard in days, then to other universities.",
    },
    {
        date: "Summer 2004",
        title: "California and Sean Parker",
        text: " Mark and Dustin move to Palo Alto. Sean Parker joins, while Eduardo stays in new York chasing advertisers.",
    },
    {
        date: "Late 2004",
        title: "Eduardo is cut out",
        text: "After a clash over the company's direction, Eduardo freezes the bank account. the company is restructured and his stake shrinks.",
    },
    {
        date: "The depositions",
        title: "Two lawsuits, one refresh",
        text: "The story is told between two legal depositions. it ends with Mark alone at a laptop, sending Erica a friend request and refreshing the page.",
    },
];

function boxed(text, width = 38) {
    const edge = "+" + "-".repeat(width) + "+";
    return [edge, "|" + (" " + text).padEnd(width) + "|", edge];
}

function rule(text, width = 40) {
    return ("==" + text + " ").padEnd(width, "=");
}

 const $ = (selector) => document.querySelector(selector);
 const sleep = (ms) => new Promise((resolve) => settimeout(resolve, ms));
 const prefersreduced = matchmedia("(prefers-reduced-motion: reduce)").matches;

 let toasttimer;
 function showtoast(message) {
    const toast = $("#toast");
    toast.textcontent = message;
    toast.classlist.add("show");
    clearTimeout(toasttimer);
    toasttimer = settimeout(() => toast.classlist.remove("show"), 2200);
 }

 let inrtodone = false;
 let matrixtimer;

 function startmetrix() {
    const pre = $("#ascii-bg");
    const GLYPHS = "01{}[]<>/=+:;#";
    const cols = Math.ceil(innerwidth / 8.4) + 1;
    const rows = Math.ceil(innerheight / 14) + 1;

    const drops = Array.from({ length: cols }, () => () => ({
        head: -Math.floor(Math.random() * rows),
        trail: Math.random() < 0.3 ? 4 + Math.floor(Math.random() * 10) : 0,
        speed: 1 + Math.floor(Math.random() * 2),
    }));

    matrixtimer = setinterval(() => {
        let text = "";
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                const d = drops[c].head - r;
                const lit = d >= 0 && d < drops[c].trail;
                text += lit ? GLYPHS[Math.floor(Math.random() * GLYPHS.length)] : " ";
            }
            text += "\n";
        }
        pre.textcontent = text;
        for (const d of drops) {
            d.head += d.speed;
            if (d.head - d.trail > rows) d.head = -Math.floor(Math.random() * rows);
        }
    }, 110);
 }

 async function typeinto(el, text, delay) {
    for (const ch of text) {
        if (introdone) return;
        el.textcontent += ch;
        await sleep(delay + Math.random() * delay);
    }
 }

 async function runintro() {
    const el = $("#typed");
    for (const line of INTRO) {
        if (introdone) return;
        if (line.type === "cmd") {
            el.textcontent += "$ ";
            await typeinto(el, line.text, 35);
            await sleep(350);
        }   else if (line.type === "art") {
            for (let i = 0; i < line.rows.length; i++) {
                if (introdone) return;
                el.textcontent += (i ? "\n" : "") + line.rows[i];
                await sleep(70);
            }
        }   else if (line.type === "bar") {
            el.textcontent += "[";
            await typeinto(el, "#". repeat(24), 40);
            el.textcontent += "] 100%";
        }   else {
            await typeinto(el, line.text, 14);
        }
        el.textcontent += "\n";
        await sleep(250);
    }
    await sleep(700);
    endintro();
 }

 function endintro () {
    if (introdone) return;
    introdone = true;
    clearInterval(matrixtimer);
    const intro = $("#intro");
    intro.classlist.add("leaving");
    document.body.classlist.remove("is-booting");
    settimeout(() => {
        intro.hidden = true;
    }, 850);
 }

 function rendercards() {
    const grid = $("#cards");
    for (const p of PEOPLE) {
        const wrap = document.createelement("div");
        wrap.innerHTML = `
        <button class="flip" type="button" aria-pressed="false" aria-label="Flip card: ${p.name}">
        <span class="flip-inner">
            <span class="face front">
                <span class="avatar">${p.initials}</span>
                <span class="name">${p.name}</span>
                <span class="sub">Played by ${p.actor}</span>
                <span class="sub">${p.network}</span>
                </span>
                <span class="face back">
                    <span class="k">status</span><span class="v">${p.status}</span>
                    <span class="k">Interests</span><span class="v">${p.interests}</span>
                    <span class="k">In the film</span><span class="v">${p.note}</span>
                    </span>
                    </span>
                    </button>
                    <button class="poke" type="button">poke</button>`;

                    const flip = wrap.queryselector(".flip");
                    flip.addeventlistener("click", () => {
                        const on = flip.getattribute("aria-pressed") === "true";
                        flip.setattribute("aria-pressed", string(!on));
                    });

                     wrap.querySelector(".poke").addEventListener("click", () => {
      showToast(`You poked ${p.name}.`);
    });
    grid.appendchild(wrap);
    }
 }
       
function rendertimeline() {
    const list = $("#tl");

    for (const ev of EVENTS) {
        const li = document.createElement("li");
        li.className = "tl-item";
        li.innerHTML = `
            <button class="tl-head" type="button" aria-expanded="false">
                <span class="tl-date">${ev.date}</span>
                <span class="tl-title">${ev.title}</span>
            </button>
            <div class="tl-body"><div><p>${ev.text}</p></div></div>`;

        const head = li.querySelector(".tl-head");
        head.addEventListener("click", () => {
            const open = head.getAttribute("aria-expanded") === "true";
            head.setAttribute("aria-expanded", String(!open));
            li.classList.toggle("open", !open);
        });

        list.appendChild(li);

        if ("IntersectionObserver" in window) {
            const seen = new IntersectionObserver(
                (entries) => {
                    for (const e of entries) {
                        if (e.isIntersecting) e.target.classList.add("seen");
                    }
                },
                { rootMargin: "0px 0px -35% 0px" }
            );
            seen.observe(li);
        } else {
            li.classList.add("seen");
        }
    }

    let waiting = false;
    function updateprogress() {
        const r = list.getBoundingClientRect();
        const p = (innerHeight * 0.6 - r.top) / r.height;
        list.style.setProperty("--p", Math.min(1, Math.max(0, p)).toFixed(3));
        waiting = false;
    }

    window.addEventListener("scroll", () => {
        if (!waiting) {
            waiting = true;
            requestAnimationFrame(updateprogress);
        }
    });
}

function setupfacemash() {
    const btn = $("#run-facemash");
    const log = $("#term-log");
    const art = $("#term-art");
    const SLOTS = 10;
    const STEPS = {
        0: "> connecting to kirkland.harvard.edu",
        3: "> copying house photo directories",
        6: "> hot_or_not: two faces, one click",
        10: "!! traffic spike: campus network overloaded",
    };
    const bar = (n) => "[" + "#".repeat(n) + "-".repeat(SLOTS - n) + "] " + n * 10 + "%";
    let running = false;

    btn.addEventListener("click", async () => {
        if (running) return;
        running = true;
        btn.disabled = true;
        art.classList.remove("hot");

        const printed = [];
        for (let n = 0; n <= SLOTS; n++) {
            if (STEPS[n]) printed.push(STEPS[n]);
            log.textContent = printed.join("\n") + "\n" + bar(n);
            await sleep(prefersreduced ? 0 : 260);
        }

        art.classList.add("hot");
        btn.disabled = false;
        running = false;
    });
}

rendercards();
rendertimeline();
setupfacemash();

$("#skip").addEventListener("click", endintro);
document.addEventListener("keydown", endintro);

if (prefersreduced) {
    endintro();
} else {
    startmatrix();
    runintro();
}