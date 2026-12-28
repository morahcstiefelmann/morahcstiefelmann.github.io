const page = document.body.dataset.grade;
const list = document.getElementById("list");
const SECTIONS = {
  "6": ["שרשים and Word List", "Skill List", "Rashi"],
  "7": ["שרשים and Word List", "Skill List", "Rashi"],
  "fun": [null],
};
const sections = SECTIONS[page];

for (const name of sections) {
  const section = document.createElement("section");
  if (name) {
    const heading = document.createElement("h2");
    heading.textContent = name;
    section.append(heading);
  }

  const games = GAMES.filter(g => g.pages.includes(page) && (!name || g.section === name));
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
