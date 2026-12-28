// The list of everything on the site. Add one line per game, like this:
// { pages: ["6"], section: "Rashi", title: "Name of game", file: "game-file.html" },
// { pages: ["fun"], title: "Name of game", file: "game-file.html" },
// The section must match a topic name for that grade in page.js.
// image is optional: it shows a picture button instead of words.
// file can also be a full web link. While file is "", the button says Coming soon.
const GAMES = [
  { pages: ["6"], section: "שרשים and Word List", title: "שרשים and Word List", file: "grade6-shorashim.html" },
  { pages: ["7"], section: "שרשים and Word List", title: "שרשים and Word List", file: "grade7-shorashim.html" },
  { pages: ["6"], section: "Skill List", title: "Skill 1: זָכָר וּנְקֵבָה - Masculine & Feminine", image: "skill1.jpg", file: "skill1.html" },
  { pages: ["6"], section: "Skill List", title: "Skill 2: יָחִיד וְרַבִּים - Singular & Plural", image: "skill2.jpg", file: "skill2.html" },
  { pages: ["6"], section: "Skill List", title: "Skill 3: מִלִּים - Types of Words", image: "skill3.jpg", file: "skill3.html" },
  { pages: ["6"], section: "Skill List", title: "Skill 4: שָׁרָשִׁים - Roots", image: "skill4.jpg", file: "skill4.html" },
  { pages: ["6"], section: "Skill List", title: "Review: Skills 1–4", review: true, file: "review.html?to=4" },
  { pages: ["6"], section: "Skill List", title: "Skill 5: פֵּרוּשׁ הַשָּׁרָשִׁים - Root Meanings", image: "skill5.jpg", file: "skill5.html" },
  { pages: ["6"], section: "Skill List", title: "Skill 6: יוֹנָה פּוֹרֵחַ - Flying-Letter Roots", image: "skill6.jpg", file: "skill6.html" },
  { pages: ["6"], section: "Skill List", title: "Skill 7: שָׁרָשִׁים - Root Meanings, List 7", image: "skill7.jpg", file: "skill7.html" },
  { pages: ["6"], section: "Skill List", title: "Skill 8: תְּחִילִיּוֹת - Prefixes", image: "skill8.jpg", file: "skill8.html" },
  { pages: ["6"], section: "Skill List", title: "Review: Skills 1–8", review: true, file: "review.html?to=8" },
  { pages: ["6"], section: "Skill List", title: "Skill 9: אוֹתִיּוֹת תַּנְיָ״א - Future Letters", image: "skill9.jpg", file: "skill9.html" },
  { pages: ["6"], section: "Skill List", title: "Skill 10: קָמַץ ה׳ – אֶל - To the (Place)", image: "skill10.jpg", file: "skill10.html" },
  { pages: ["6"], section: "Skill List", title: "Skill 11: שָׁרָשִׁים - Wake early, give, see, get up, be able, bow, travel, fear", image: "skill11.jpg", file: "skill11.html" },
  { pages: ["6"], section: "Skill List", title: "Skill 12: זְמַן הֹוֶה - The four forms of the present tense", image: "skill12.jpg", file: "skill12.html" },
  { pages: ["6"], section: "Skill List", title: "Review: Skills 1–12", review: true, file: "review.html?to=12" },
  { pages: ["6", "7"], section: "Rashi", title: "Rashi Reading Practice", image: "rashi-reading.jpg", file: "rashi-reading.html" },
  { pages: ["6", "7"], section: "Rashi", title: "Rashi Race", image: "rashi-race.jpg", file: "rashi-race.html" },
  { pages: ["6"], section: "Rashi", title: "Every Word Has a Job", image: "every-word-has-a-job.jpg", file: "every-word-has-a-job.html" },
  { pages: ["fun"], title: "Escape Game: Skills 1–15", image: "escape-from-mitzrayim.jpg", file: "escape-from-mitzrayim.html" },
  { pages: ["fun"], title: "חנוכה Game", image: "chanukah-game.jpg", file: "chanukah-game.html" },
  { pages: ["7"], section: "Skill List", title: "Skills 1–10 review", image: "grade7-skills-1-10.jpg", file: "grade7-skills-1-10.html" },
  { pages: ["7"], section: "Skill List", title: "Skills 11–20 review", image: "grade7-skills-11-20.jpg", file: "grade7-skills-11-20.html" },
  { pages: ["7"], section: "Rashi", title: "Every Word Has a Job", image: "every-word-has-a-job-7.jpg", file: "every-word-has-a-job-7.html" },
];
