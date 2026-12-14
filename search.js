(() => {
  const scriptUrl = document.currentScript.src;
  const siteRoot = new URL(".", scriptUrl);
  const pages = [
    { title: "Home", path: "index.html", group: "Start here", keywords: "welcome fan wiki camp half blood" },
    { title: "Percy Jackson and the Olympians (PJO)", path: "series/percy-jackson-and-the-olympians.html", group: "Series guide", keywords: "pjo percy jackson olympians original greek five books lightning thief sea monsters titans curse labyrinth last olympian" },
    { title: "Senior Year Adventures", path: "series/senior-year-adventures.html", group: "Series guide", keywords: "percy chalice wrath triple goddess chalice of the gods wrath of the triple goddess" },
    { title: "The Heroes of Olympus", path: "series/heroes-of-olympus.html", group: "Series guide", keywords: "hoo heroes olympus greek roman jason piper leo hazel frank lost hero son neptune mark athena house hades blood olympus" },
    { title: "The Trials of Apollo", path: "series/trials-of-apollo.html", group: "Series guide", keywords: "toa trials apollo lester meg hidden oracle dark prophecy burning maze tyrants tomb tower nero" },
    { title: "Magnus Chase and the Gods of Asgard", path: "series/magnus-chase.html", group: "Series guide", keywords: "magnus chase norse mythology einherjar samirah sam alex valhalla sword of summer hammer thor ship of the dead" },
    { title: "The Kane Chronicles", path: "series/kane-chronicles.html", group: "Series guide", keywords: "kane chronicles egyptian mythology carter sadie red pyramid throne of fire serpent shadow" },
    { title: "All series guides", path: "series/index.html", group: "Series directory", keywords: "books reading order" },
    { title: "The Lightning Thief", path: "books/lightning-thief.html", group: "Book 1", keywords: "lightning thief tlt percy jackson zeus bolt stolen master bolt" },
    { title: "The Sea of Monsters", path: "books/sea-of-monsters.html", group: "Book 2", keywords: "golden fleece cyclops tyson" },
    { title: "The Titan’s Curse", path: "books/titans-curse.html", group: "Book 3", keywords: "titans curse titan's curse bianca di angelo nico artemis hunters ttc" },
    { title: "The Battle of the Labyrinth", path: "books/battle-of-labyrinth.html", group: "Book 4", keywords: "daedalus maze labyrinth" },
    { title: "The Last Olympian", path: "books/last-olympian.html", group: "Book 5", keywords: "manhattan kronos battle" },
    { title: "The Chalice of the Gods", path: "books/chalice-of-the-gods.html", group: "Senior Year Adventure", keywords: "ganymede college" },
    { title: "Wrath of the Triple Goddess", path: "books/wrath-of-the-triple-goddess.html", group: "Senior Year Adventure", keywords: "hecate pets gale hecuba" },
    { title: "Character guide", path: "characters/index.html", group: "Characters", keywords: "character characters person people percy annabeth grover clarisse nico bianca luke thalia rachel zoe tyson will beckendorf ethan juniper chiron olympians aphrodite ares athena calypso demeter hera hephaestus poseidon selena travis connor" },
    { title: "Percy Jackson", path: "characters/percy-jackson.html", group: "Character", keywords: "percy jackson perseus poseidon narrator hero" },
    { title: "Annabeth Chase", path: "characters/annabeth-chase.html", group: "Character", keywords: "annabeth chase annabeth athena architect" },
    { title: "Grover Underwood", path: "characters/grover-underwood.html", group: "Character", keywords: "grover underwood satyr friend pan" },
    { title: "Clarisse La Rue", path: "characters/clarisse-la-rue.html", group: "Character", keywords: "ares cabin counselor" },
    { title: "Nico di Angelo", path: "characters/nico-di-angelo.html", group: "Character", keywords: "nico di angelo nico hades bianca ghost king" },
    { title: "Bianca di Angelo", path: "characters/bianca-di-angelo.html", group: "Character", keywords: "bianca di angelo bianca nico artemis hunter" },
    { title: "Luke Castellan", path: "characters/luke-castellan.html", group: "Character", keywords: "luke castellan hermes kronos" },
    { title: "Thalia Grace", path: "characters/thalia-grace.html", group: "Character", keywords: "thalia grace zeus jason hunters artemis pine tree" },
    { title: "Tyson", path: "characters/tyson.html", group: "Character", keywords: "tyson cyclops percy half brother poseidon" },
    { title: "Rachel Elizabeth Dare", path: "characters/rachel-elizabeth-dare.html", group: "Character", keywords: "rachel elizabeth dare rachel oracle delphi mortal" },
    { title: "Places guide", path: "places/index.html", group: "Places", keywords: "places location locations map camp half blood long island yancy academy metropolitan museum montauk beach aunty em garden gnome emporium medusa gateway arch st louis lotus hotel casino las vegas underworld los angeles empire state mount olympus sea of monsters meriwether prep circe circe's island polyphemus polyphemus's island cave westover hall washington dc hoover dam mount tamalpais goode high school labyrinth mount st helens manhattan central park" },
    { title: "Camp Half-Blood", path: "places/camp-half-blood.html", group: "Place", keywords: "camp cabins poseidon athena" },
    { title: "Monsters guide", path: "monsters/index.html", group: "Monsters", keywords: "creatures myth" },
    { title: "The Minotaur", path: "monsters/minotaur.html", group: "Monster", keywords: "bull crete maze" },
    { title: "TV & Movies", path: "adaptations/index.html", group: "Screen versions", keywords: "adaptations television film" },
    { title: "Disney+ TV show", path: "adaptations/tv-show.html", group: "Screen version", keywords: "season cast episodes walker scobell" },
    { title: "Percy Jackson movies", path: "adaptations/movies.html", group: "Screen version", keywords: "film cast logan lerman alexandra daddario" }
  ];

  const field = document.querySelector("#wiki-search");
  const form = document.querySelector(".site-search");
  const results = document.querySelector("#wiki-search-results");
  const status = document.querySelector("#wiki-search-status");
  if (!field || !results || !status) return;

  const normalize = (value) => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/['’]s\b/g, "").replace(/[’‘'&.,:;!?()]/g, " ");
  const hide = () => {
    results.hidden = true;
    field.setAttribute("aria-expanded", "false");
  };
  const placeResults = () => {
    const box = field.getBoundingClientRect();
    const width = Math.min(380, window.innerWidth - 24);
    results.style.left = `${Math.max(12, Math.min(box.left, window.innerWidth - width - 12))}px`;
    results.style.top = `${box.bottom + 8}px`;
    results.style.width = `${width}px`;
  };
  const showResults = (query) => {
    const terms = normalize(query).trim().split(/\s+/).filter(Boolean);
    results.replaceChildren();
    if (!terms.length) {
      status.textContent = "";
      hide();
      return;
    }

    const matches = pages.map((page) => {
      const title = normalize(page.title);
      const searchable = normalize(`${page.title} ${page.group} ${page.keywords}`);
      const score = title === terms.join(" ") ? 0 : title.startsWith(terms.join(" ")) ? 1 : title.includes(terms.join(" ")) ? 2 : 3;
      return { page, score, searchable };
    }).filter((item) => terms.every((term) => item.searchable.includes(term)))
      .sort((a, b) => a.score - b.score || a.page.title.localeCompare(b.page.title));

    if (!matches.length) {
      const empty = document.createElement("li");
      empty.className = "search-empty";
      empty.textContent = "No matching pages. Try a character, book, or series name.";
      results.append(empty);
      status.textContent = "No matching pages.";
    } else {
      matches.slice(0, 8).forEach(({ page }) => {
        const item = document.createElement("li");
        const link = document.createElement("a");
        const title = document.createElement("strong");
        const group = document.createElement("span");
        link.href = new URL(page.path, siteRoot).href;
        title.textContent = page.title;
        group.textContent = page.group;
        link.append(title, group);
        item.append(link);
        results.append(item);
      });
      status.textContent = `${matches.length} matching ${matches.length === 1 ? "page" : "pages"}.`;
    }
    placeResults();
    results.hidden = false;
    field.setAttribute("aria-expanded", "true");
  };

  field.addEventListener("input", () => showResults(field.value));
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const firstMatch = results.querySelector("a");
    if (firstMatch) window.location.assign(firstMatch.href);
    else showResults(field.value);
  });
  field.addEventListener("keydown", (event) => {
    if (event.key === "ArrowDown" && !results.hidden) {
      event.preventDefault();
      results.querySelector("a")?.focus();
    } else if (event.key === "Escape") {
      field.value = "";
      status.textContent = "";
      hide();
    }
  });
  document.addEventListener("pointerdown", (event) => {
    if (!event.target.closest(".site-search")) hide();
  });
  window.addEventListener("resize", () => { if (!results.hidden) placeResults(); });
  window.addEventListener("scroll", () => { if (!results.hidden) placeResults(); }, true);
})();
