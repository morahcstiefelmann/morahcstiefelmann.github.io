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
  for (const g of games) {
    const link = document.createElement("a");
    link.className = "game";
    link.href = g.file;
    link.dir = /[a-z]/i.test(g.title) ? "ltr" : "rtl";
    link.textContent = g.title;
    section.append(link);
  }
  list.append(section);
}
