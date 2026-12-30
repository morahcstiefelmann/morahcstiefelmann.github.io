const page = document.body.dataset.grade;
const list = document.getElementById("list");
const SECTIONS = {
  "6": ["שרשים and Word List", "Skill List", "פסוקים", "רש״י"],
  "7": ["שרשים and Word List", "Skill List", "פסוקים", "רש״י"],
  "fun": ["6th Grade", "7th Grade", "Both Grades"],
};
const sections = SECTIONS[page];

const heading1 = document.querySelector("h1");
const back = document.querySelector(".back");
const pageTitle = heading1.textContent;
const backText = back.textContent, backLink = back.getAttribute("href");

function gamesIn(name) { return GAMES.filter(g => g.pages.includes(page) && (!name || g.section === name)); }

// The grade page: one button for each topic
function showTopics() {
  heading1.textContent = pageTitle;
  back.textContent = backText;
  back.href = backLink;
  list.replaceChildren();
  sections.forEach((name, i) => {
    const games = gamesIn(name);
    const only = games.length === 1 && !games[0].image;
    const button = document.createElement("a");
    button.className = "game";
    button.dir = "ltr";
    button.textContent = name;
    button.href = only ? games[0].file : "#" + (i + 1);
    list.append(button);
  });
}

// Fun & Games: a button for each grade, then the games for both grades
function showFun() {
  heading1.textContent = pageTitle;
  back.textContent = backText;
  back.href = backLink;
  list.replaceChildren();
  const grades = document.createElement("div");
  grades.className = "grades";
  grades.style.cssText = "margin: 20px 0 36px; text-align: center";
  ["g6", "g7"].forEach((color, i) => {
    const button = document.createElement("a");
    button.className = "grade " + color;
    button.href = "#" + (i + 1);
    button.textContent = sections[i];
    grades.append(button);
  });
  list.append(grades);
  addGames("Both Grades");
}

function showSection(name) {
  list.replaceChildren();
  if (name) {
    heading1.textContent = page === "fun" ? name + " " + pageTitle : name;
    back.textContent = "Back to " + pageTitle;
    back.href = "#";
  }
  addGames(name);
}

function addGames(name) {
  const section = document.createElement("section");
  const games = gamesIn(name);
  if (games.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty";
    empty.textContent = "Coming soon!";
    section.append(empty);
  }
  const grid = document.createElement("div");
  grid.className = "pictures";
  for (const g of games) {
    const button = document.createElement(g.file ? "a" : "div");
    if (g.file) button.href = g.file;
    if (g.review) {
      button.className = "review";
      button.textContent = "⭐ " + g.title;
      grid.append(button);
    } else if (g.image) {
      button.className = g.file ? "picture" : "picture soon";
      const img = document.createElement("img");
      img.src = g.image;
      img.alt = g.title;
      button.append(img);
      if (!g.file) {
        const note = document.createElement("span");
        note.textContent = "Coming soon!";
        button.append(note);
      }
      grid.append(button);
    } else {
      button.className = "game";
      button.dir = /[a-z]/i.test(g.title) ? "ltr" : "rtl";
      button.textContent = g.title;
      section.append(button);
    }
  }
  if (grid.children.length) section.append(grid);
  list.append(section);
}

function show() {
  const name = sections[Number(location.hash.slice(1)) - 1];
  if (name && name !== "Both Grades") showSection(name);
  else if (page === "fun") showFun();
  else showTopics();
  window.scrollTo(0, 0);
}
window.addEventListener("hashchange", show);
show();
