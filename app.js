const STORAGE_KEY = "outpost-escape-rooms-v1";
const STARTER_CATALOG_KEY = "outpost-starter-catalog-v6";
const BACKUP_FORMAT = "outpost-escape-room-backup";
const roomRepository = new EscapeRoomDomain.RoomRepository(STORAGE_KEY);
const SCENE_WIDTH = 800;
const SCENE_HEIGHT = 450;
const SCENE_DEFAULTS = [
  { name: "Grandfather clock", icon: "◷", x: 128, y: 112 },
  { name: "Cipher note", icon: "▤", x: 400, y: 108 },
  { name: "Gear drawer", icon: "⚙", x: 672, y: 112 },
  { name: "Pendulum", icon: "⌁", x: 128, y: 335 },
  { name: "Exit lock", icon: "⌑", x: 672, y: 335 },
  { name: "Bookcase", icon: "▥", x: 250, y: 112 },
  { name: "Tool chest", icon: "▣", x: 550, y: 335 },
  { name: "Wall portrait", icon: "▧", x: 250, y: 335 },
  { name: "Hidden panel", icon: "◇", x: 400, y: 335 },
  { name: "Workshop door", icon: "⌑", x: 672, y: 225 }
];
const SCENE_SOLIDS = [
  { x: 37, y: 187, w: 132, h: 75 },
  { x: 315, y: 185, w: 170, h: 90 },
  { x: 590, y: 187, w: 132, h: 75 },
  { x: 317, y: 306, w: 166, h: 32 }
];
const PUZZLE_TYPES = ["Riddle", "Cipher", "Math", "Sequence", "Word scramble", "Code lock"];
const TYPE_DESCRIPTIONS = {
  "Riddle": "A clock has hands but no arms. What is it?",
  "Cipher": "Decode the message using the clue below.",
  "Math": "Solve the equation to find the combination.",
  "Sequence": "Find the next number in the sequence.",
  "Word scramble": "Unscramble the letters to reveal the word.",
  "Code lock": "Enter the code to open the lock."
};
const starterRooms = [{
  id: "starter-room",
  name: "The Haunted Clockmaker",
  theme: "Horror",
  difficulty: "Medium",
  story: "At the edge of town, an abandoned clockmaker's workshop wakes at midnight. Dust covers every ledger, the furnace ticks like a heartbeat, and a ghostly presence is winding the clocks backward. Search the brass-lined rooms, decode the old workshop's trail, and find the hidden key before the last chime.",
  timeLimit: 15,
  hintLimit: 3,
  puzzles: [
    { type: "Riddle", title: "The silent witness", object: "Grandfather clock", prompt: "Among the stopped clocks, one keeps a riddle carved beneath its face:\n\n'I have a face and two hands, but no arms or legs. I stand still, yet tell you where to go. What am I?'", answer: "clock", hint: "Look for the object that measures every passing moment." },
    { type: "Cipher", title: "A shifted message", object: "Cipher note", prompt: "A penciled note lies beside the gears. It reads 'LFZ', and the margin says every letter was shifted forward by one. Shift each letter back to reveal the word.", answer: "key", hint: "Move every letter one place earlier: L becomes K, F becomes E." },
    { type: "Math", title: "The brass gears", object: "Gear drawer", prompt: "Three brass gears turn together. Each gear has exactly 8 teeth. Add all 24 teeth, then divide by the number of gears. The result opens the drawer.", answer: "8", hint: "First multiply 3 by 8, then divide the total by 3." },
    { type: "Sequence", title: "The pendulum's rhythm", object: "Pendulum", prompt: "The pendulum strikes beside a row of marks: 2, 4, 8, 16, __.\n\nListen to the doubling rhythm and enter the next number.", answer: "32", hint: "Double each number to find the next: 16 becomes 32." },
    { type: "Code lock", title: "One last turn", object: "Exit lock", prompt: "The exit lock is stamped with a tiny sundial. It asks for the number of minutes in one complete hour.", answer: "60", hint: "A clock face has 60 of these marks around it." }
  ]
}, {
  id: "starter-cozy-riddles",
  name: "The Cozy Riddle Room",
  theme: "Mystery",
  difficulty: "Easy",
  story: "A friendly reading room welcomes first-time explorers. Sunlight warms the carpet, the objects have helpful labels, and every clue is short and clearly written.",
  timeLimit: 12,
  hintLimit: 6,
  puzzles: [
    { type: "Riddle", title: "The patient blanket", object: "Wall portrait", prompt: "A note in the reading chair asks:\n\n'I cover the earth and fall from clouds, but I am not a blanket. I melt in the sun and can be cold in your hand. What am I?'", answer: "snow", hint: "Winter leaves a soft white trail." },
    { type: "Math", title: "The tea tray", object: "Gear drawer", prompt: "Three cups and four cups rest on the tray. If no cup is removed, how many cups are there altogether?", answer: "7", hint: "Add 3 and 4." },
    { type: "Sequence", title: "The reading ladder", object: "Hidden panel", prompt: "The panel shows four gentle steps:\n\n1, 3, 5, 7, __\n\nWhat comes next?", answer: "9", hint: "The pattern adds two each time." }
  ]
}, {
  id: "starter-museum",
  name: "The Vanishing Exhibit",
  theme: "Mystery",
  difficulty: "Easy",
  story: "The museum has closed, but the curator's star exhibit is missing. Follow red-gallery cords past waxed floors and velvet ropes before the night guard completes her rounds.",
  timeLimit: 20,
  hintLimit: 4,
  puzzles: [
    { type: "Riddle", title: "The empty portrait", object: "Portrait frame", prompt: "A label beneath a blank frame reads:\n\n'I can be broken without hands and seen without eyes. I copy every face, but I hold no painting. What am I?'", answer: "reflection", hint: "You meet me whenever you look into still water or glass." },
    { type: "Cipher", title: "The curator's backward name", object: "Cipher note", prompt: "A card behind the pedestal shows the letters 'LOOHCS'. Read them in reverse to reveal the place where students take lessons.", answer: "school", hint: "The letters become S, C, H, O, O, L." },
    { type: "Code lock", title: "The exhibit case", object: "Hidden panel", prompt: "The last artifact tag asks:\n\nHow many vowels are in the word 'GALLERY'?", answer: "2", hint: "Count A and E; skip G, L, L, R, Y." }
  ]
}, {
  id: "starter-space",
  name: "Signal from Tomorrow",
  theme: "Sci-fi",
  difficulty: "Hard",
  story: "A research station is drifting beyond the mapped solar system. Its navigation lights blink in an unfamiliar language, storage compartments are sealed, and oxygen reserve screens are falling toward zero.",
  timeLimit: 25,
  hintLimit: 3,
  puzzles: [
    { type: "Math", title: "Oxygen reserve", object: "Control console", prompt: "The damaged life-support console shows 80 oxygen units. The recycler consumes 25 units. How many remain?", answer: "55", hint: "Subtract 25 from 80." },
    { type: "Sequence", title: "Incoming coordinates", object: "Wall map", prompt: "Coordinates scroll across the dark star map:\n\n5, 10, 20, 40, __\n\nComplete the sequence.", answer: "80", hint: "Each coordinate is twice the previous one." },
    { type: "Riddle", title: "The silent satellite", object: "Exit lock", prompt: "The airlock asks:\n\n'I orbit without wings and glow without flame. I follow worlds around, but I am not the sun. What am I?'", answer: "moon", hint: "A planet's natural companion shines in the night." }
  ]
}, {
  id: "starter-fantasy",
  name: "The Dragon's Archive",
  theme: "Fantasy",
  difficulty: "Medium",
  story: "The royal library has sealed itself around an ancient dragon's first tale. Floating candles illuminate chained books, and runes shift whenever the room falls silent.",
  timeLimit: 18,
  hintLimit: 4,
  puzzles: [
    { type: "Word scramble", title: "The hidden spellcaster", object: "Bookcase", prompt: "Silver letters tumble from the bookcase:\n\nZ-D-I-R-A-W\n\nUnscramble them to reveal a magical being that uses spells.", answer: "wizard", hint: "The word begins with W." },
    { type: "Riddle", title: "The spellbound page", object: "Hidden panel", prompt: "A spellbound page reads:\n\n'I have keys but open no doors. I have a space but no room. You can enter, but cannot go outside. What am I?'", answer: "keyboard", hint: "A mage might use this tool to send a magical message to a distant tower." },
    { type: "Cipher", title: "The final rune", object: "Cipher note", prompt: "The rune set uses the pattern 1, 1, 2, 3, 5. Add the last two runic numbers to reveal the next rune.", answer: "8", hint: "Two of the smallest marks combine to make the next." }
  ]
}, {
  id: "starter-heist",
  name: "The Velvet Ledger",
  theme: "Heist",
  difficulty: "Hard",
  story: "The exclusive Blackwood Club keeps a secret ledger in its private vault. A silent alarm camera watches the gallery while the elevator crew changes in the lobby below.",
  timeLimit: 22,
  hintLimit: 2,
  puzzles: [
    { type: "Sequence", title: "The watch rotation", object: "Tool chest", prompt: "The vault lock cycles through engraved watch marks:\n\n1, 4, 9, 16, __\n\nWhat number comes next?", answer: "25", hint: "These are square numbers: 1, 2, 3, 4, then 5." },
    { type: "Cipher", title: "The house code", object: "Cipher note", prompt: "A scrap of code reads 'TLUAV'. Reverse it to reveal the locked room where the ledger is kept.", answer: "vault", hint: "Read the letters from right to left." },
    { type: "Math", title: "The split alarm", object: "Gear drawer", prompt: "The alarm lasts 48 seconds. If three identical guards share the watch equally, how many seconds does each guard cover?", answer: "16", hint: "Divide 48 by 3." }
  ]
}];

const LEGACY_STARTER_PROMPTS = {
  "starter-cozy-riddles": [
    "A cheerful label beside the portrait reads:\n\n'I have a face and two hands, but no arms or legs. What am I?'",
    "The drawer has a simple test written on it:\n\nWhat is 5 + 3?",
    "The hidden panel displays a number pattern:\n\n3, 6, 9, __\n\nWhat is the next number?"
  ],
  "starter-museum": [
    "Beside the empty pedestal, a placard asks:\n\n'I have a face and hands, but I do not clap. I hang on a wall and never speak. What am I?'",
    "The curator left mixed-up letter tiles beneath the display lamp:\n\nUSEMU M\n\nArrange them into the name of a place that displays old objects.",
    "The empty exhibit case asks for the number of letters in the word 'MUSEUM'.\n\nCount M-U-S-E-U-M and enter the total."
  ],
  "starter-space": [
    "The damaged life-support console reads 80 oxygen units. The recycler reports a gain of 25 units. Subtract the reserve used to find what remains.",
    "Coordinates scroll across the dark star map:\n\n3, 6, 12, 24, __\n\nComplete the sequence.",
    "The emergency lock accepts binary, not ordinary decimal. Enter the binary number that represents decimal ten."
  ],
  "starter-fantasy": [
    "Golden letters tumble from the bookcase:\n\nH-I-N-D-R-A-G\n\nUnscramble them to reveal a legendary fire-breathing creature.",
    "A spellbound page has a final riddle:\n\n'I am taken from a mine and shut inside a wooden case. Everyone uses me, yet I am not alive. What am I?'",
    "The final rune set reads 'BFT'. Move each letter forward one place in the alphabet, preserving the order, to reveal the word beneath."
  ],
  "starter-heist": [
    "The vault lock cycles through engraved watch marks:\n\n1, 1, 2, 3, 5, __\n\nWhat number comes next?",
    "A letter tile set fell behind the safe: ODWOODLBCAK\n\nUnscramble it to reveal the club's name.",
    "The alarm cycle lasts 36 seconds and is watched by 3 guards. The timing is split equally among them.\n\nHow many seconds does each share cover?"
  ]
};

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

let rooms = null;
let activeRoomId = null;
let editingRoomId = null;
let game = null;
let timerInterval = null;
let toastTimeout = null;
let sceneCanvas = null;
let sceneContext = null;
let sceneFrame = null;
let sceneLastFrame = 0;
const sceneKeys = new Set();
rooms = loadRooms();

function loadRooms() {
  try {
    const stored = roomRepository.load();
    const storage = roomRepository.getStorage();
    if (stored === null) {
      const starters = starterRooms.map(room => new EscapeRoomDomain.EscapeRoom(room));
      roomRepository.save(starters);
      storage.setItem(STARTER_CATALOG_KEY, "seeded");
      return starters;
    }
    if (storage.getItem(STARTER_CATALOG_KEY) !== "seeded") {
      const knownIds = new Set(stored.map(room => room.id));
      const additions = starterRooms
        .filter(room => !knownIds.has(room.id))
        .map(room => new EscapeRoomDomain.EscapeRoom(room));
      const refreshedStarterIds = new Map(starterRooms
        .filter(room => LEGACY_STARTER_PROMPTS[room.id])
        .map(room => [room.id, new EscapeRoomDomain.EscapeRoom(room)]));
      let refreshed = false;
      const merged = [...additions, ...stored.map(room => {
        const legacyPrompts = LEGACY_STARTER_PROMPTS[room.id];
        if (!legacyPrompts || room.puzzles.length !== legacyPrompts.length) return room;
        const matchesLegacyCatalog = room.puzzles.every((puzzle, index) =>
          puzzle.prompt === legacyPrompts[index]
        );
        if (!matchesLegacyCatalog) return room;
        refreshed = true;
        return refreshedStarterIds.get(room.id);
      })];
      if (additions.length || refreshed) roomRepository.save(merged);
      storage.setItem(STARTER_CATALOG_KEY, "seeded");
      return merged;
    }
    return stored;
  } catch (error) {
    console.error("Could not load saved escape rooms.", error);
    showToast("Saved rooms could not be loaded.");
  }
  return starterRooms.map(room => new EscapeRoomDomain.EscapeRoom(room));
}

function saveRooms() {
  try {
    roomRepository.save(rooms);
    return true;
  } catch (error) {
    console.error("Could not save escape rooms.", error);
    showToast("Could not save. Check this browser's storage settings.");
    return false;
  }
}

function exportRoomBackup() {
  try {
    const backup = {
      format: BACKUP_FORMAT,
      version: 1,
      rooms: rooms.map(room => room.toJSON())
    };
    const blob = new Blob([JSON.stringify(backup, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `outpost-rooms-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast(`Exported ${rooms.length} escape room${rooms.length === 1 ? "" : "s"}.`);
  } catch (error) {
    console.error("Could not export escape rooms.", error);
    showToast("Could not create a room backup.");
  }
}

async function importRoomBackup(event) {
  const input = event.currentTarget;
  const file = input.files[0];
  if (!file) return;
  try {
    if (file.size > 2_000_000) throw new Error("Backup files must be smaller than 2 MB.");
    const backup = JSON.parse(await file.text());
    if (backup?.format !== BACKUP_FORMAT || backup.version !== 1 || !Array.isArray(backup.rooms)) {
      throw new Error("This is not a supported Outpost room backup.");
    }
    const imported = backup.rooms.map(room => new EscapeRoomDomain.EscapeRoom(room));
    const knownIds = new Set(rooms.map(room => room.id));
    const additions = imported.filter(room => {
      if (knownIds.has(room.id)) return false;
      knownIds.add(room.id);
      return true;
    });
    if (!additions.length) {
      showToast("This backup contains no new rooms.");
      return;
    }
    const previousRooms = rooms;
    rooms = [...additions, ...rooms];
    if (!saveRooms()) {
      rooms = previousRooms;
      return;
    }
    renderRooms();
    const duplicateCount = imported.length - additions.length;
    showToast(`Imported ${additions.length} room${additions.length === 1 ? "" : "s"}${duplicateCount ? `; skipped ${duplicateCount} duplicate${duplicateCount === 1 ? "" : "s"}` : ""}.`);
  } catch (error) {
    console.error("Could not import escape room backup.", error);
    showToast(`Import failed: ${error.message}`);
  } finally {
    input.value = "";
  }
}

function escapeHtml(value = "") {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

function showToast(message) {
  const toast = $("#toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove("show"), 2600);
}

function switchView(name) {
  if (timerInterval && name !== "player") stopTimer();
  $$(".view").forEach(view => view.classList.toggle("active", view.id === `${name}-view`));
  $$(".nav-item").forEach(item => item.classList.toggle("active", item.dataset.view === name));
  const label = { dashboard: "Overview", library: "My escape rooms", creator: "Room creator", player: "Playing a room" }[name];
  $("#breadcrumb-current").textContent = label;
  if (name === "dashboard" || name === "library") renderRooms();

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderRooms() {
  $("#room-count").textContent = rooms.length;
  $("#stat-rooms").textContent = rooms.length;
  $("#stat-puzzles").textContent = rooms.reduce((total, room) => total + room.puzzles.length, 0);
  $("#sidebar-rooms").innerHTML = rooms.slice(0, 5).map(room => `
    <button class="sidebar-room" data-play="${escapeHtml(room.id)}"><span class="room-dot"></span><span>${escapeHtml(room.name)}</span></button>
  `).join("") || '<div class="sidebar-room">No rooms yet</div>';

  const cards = rooms.map(room => roomCard(room)).join("");
  $("#dashboard-rooms").innerHTML = cards || "";
  const query = ($("#room-search")?.value || "").trim().toLowerCase();
  const difficulty = $("#difficulty-filter")?.value || "All";
  const filtered = rooms.filter(room => {
    const matchesQuery = `${room.name} ${room.theme} ${room.story}`.toLowerCase().includes(query);
    const matchesDifficulty = difficulty === "All" || room.difficulty === difficulty;
    return matchesQuery && matchesDifficulty;
  });
  $("#library-rooms").innerHTML = filtered.map(roomCard).join("");
  $("#empty-library").classList.toggle("hidden", filtered.length > 0);
  $("#results-label").textContent = `${filtered.length} ${filtered.length === 1 ? "room" : "rooms"}`;
}

function roomCard(room) {
  const themeClass = `cover-${String(room.theme || "custom").toLowerCase().replace(/[^a-z]/g, "")}`;
  return `<article class="room-card">
    <div class="room-cover ${themeClass}">
      <span class="room-theme-tag">${escapeHtml((room.theme || "Custom").toUpperCase())}</span>
      <span class="room-cover-detail">${escapeHtml(room.difficulty.toUpperCase())} · ${room.hintLimit} HINTS</span>
      <span class="cover-shape"></span><span class="cover-mark">✳</span>
    </div>
    <div class="room-card-content">
      <h3>${escapeHtml(room.name)}</h3>
      <p class="room-description">${escapeHtml(room.story)}</p>
      <div class="room-card-meta"><span>▤ ${room.puzzles.length} puzzles</span><span>◷ ${room.timeLimit} min</span><span>✦ ${room.hintLimit} hints</span><span>${escapeHtml(room.difficulty)}</span></div>
      <div class="room-card-actions">
        <button data-edit="${escapeHtml(room.id)}">Edit</button><button data-delete="${escapeHtml(room.id)}">Delete</button>
        <button class="easy-card" data-play-easy="${escapeHtml(room.id)}">Easy mode</button>
        <button class="play-card" data-play="${escapeHtml(room.id)}">Play room →</button>
      </div>
    </div>
  </article>`;
}

function startNewRoom() {
  editingRoomId = null;
  $("#room-form").reset();
  $("#room-time").value = 15;
  $("#room-hints").value = 3;
  $("#creator-title").textContent = "Create your room";
  renderPuzzleEditor([{ type: "Riddle", title: "", prompt: "", answer: "", hint: "" }]);
  updatePreview();
  switchView("creator");
}

function editRoom(id) {
  const room = rooms.find(item => item.id === id);
  if (!room) return;
  editingRoomId = room.id;
  $("#creator-title").textContent = "Edit your room";
  $("#room-name").value = room.name;
  $("#room-theme").value = room.theme;
  $("#room-difficulty").value = room.difficulty;
  $("#room-story").value = room.story;
  $("#room-time").value = room.timeLimit;
  $("#room-hints").value = room.hintLimit;
  renderPuzzleEditor(room.puzzles);
  updatePreview();
  switchView("creator");
}

function renderPuzzleEditor(puzzles) {
  $("#puzzle-editor-list").innerHTML = "";
  puzzles.forEach(puzzle => addPuzzle(puzzle));
  updatePreview();
}

function addPuzzle(puzzle = { type: "Riddle", title: "", prompt: "", answer: "", hint: "" }) {
  const index = $$(".puzzle-item", $("#puzzle-editor-list")).length;
  const item = document.createElement("div");
  item.className = "puzzle-item";
  item.innerHTML = `
    <div class="puzzle-item-head">
      <span class="puzzle-index">${String(index + 1).padStart(2, "0")}</span>
      <select class="puzzle-kind" aria-label="Puzzle type">${PUZZLE_TYPES.map(type => `<option ${type === puzzle.type ? "selected" : ""}>${escapeHtml(type)}</option>`).join("")}</select>
      <button class="remove-puzzle" type="button" aria-label="Remove puzzle">×</button>
    </div>
    <div class="puzzle-fields">
      <label class="field wide">Puzzle title<input class="puzzle-title" maxlength="70" placeholder="e.g. The hidden message" value="${escapeHtml(puzzle.title)}" required></label>
      <label class="field wide">Puzzle prompt<textarea class="puzzle-prompt-input" rows="2" maxlength="500" placeholder="${escapeHtml(TYPE_DESCRIPTIONS[puzzle.type] || "Describe the puzzle to solve.")}" required>${escapeHtml(puzzle.prompt)}</textarea></label>
      <label class="field wide">Scene object<input class="puzzle-object" maxlength="35" placeholder="e.g. Grandfather clock" value="${escapeHtml(puzzle.object || "")}"></label>
      <label class="field">Correct answer<input class="puzzle-answer" maxlength="100" placeholder="Answer players must enter" value="${escapeHtml(puzzle.answer)}" required></label>
      <label class="field">Hint<input class="puzzle-hint" maxlength="180" placeholder="A nudge in the right direction" value="${escapeHtml(puzzle.hint)}"></label>
    </div>`;
  $("#puzzle-editor-list").append(item);
  item.querySelector(".remove-puzzle").addEventListener("click", () => {
    item.remove();
    renumberPuzzles();
    updatePreview();
  });
  item.querySelector(".puzzle-kind").addEventListener("change", event => {
    item.querySelector(".puzzle-prompt-input").placeholder = TYPE_DESCRIPTIONS[event.target.value];
  });
  item.addEventListener("input", updatePreview);
  item.addEventListener("change", updatePreview);
  renumberPuzzles();
}

function renumberPuzzles() {
  $$(".puzzle-item", $("#puzzle-editor-list")).forEach((item, index) => {
    $(".puzzle-index", item).textContent = String(index + 1).padStart(2, "0");
  });
  $("#puzzle-total").textContent = `${$$(".puzzle-item", $("#puzzle-editor-list")).length} puzzles`;
}

function collectPuzzles() {
  return $$(".puzzle-item", $("#puzzle-editor-list")).map(item => ({
    type: $(".puzzle-kind", item).value,
    title: $(".puzzle-title", item).value.trim(),
    prompt: $(".puzzle-prompt-input", item).value.trim(),
    object: $(".puzzle-object", item).value.trim(),
    answer: $(".puzzle-answer", item).value.trim(),
    hint: $(".puzzle-hint", item).value.trim()
  }));
}

function updatePreview() {
  if (!$("#preview-name")) return;
  $("#preview-name").textContent = $("#room-name").value.trim() || "Your room name";
  $("#preview-theme").textContent = `${$("#room-theme").value.toUpperCase()} · ${$("#room-difficulty").value.toUpperCase()}`;
  $("#preview-story").textContent = $("#room-story").value.trim() || "Your story will set the stage for an unforgettable escape.";
  $("#preview-time").textContent = $("#room-time").value || "15";
  $("#preview-hints").textContent = $("#room-hints").value || "0";
  const count = $$(".puzzle-item", $("#puzzle-editor-list")).length;
  $("#preview-puzzles").textContent = count;
  $("#puzzle-total").textContent = `${count} ${count === 1 ? "puzzle" : "puzzles"}`;
}

function submitRoom(event) {
  event.preventDefault();
  const puzzles = collectPuzzles();
  if (!puzzles.length) {
    showToast("Add at least one puzzle before saving.");
    $("#add-puzzle").focus();
    return;
  }
  let room;
  try {
    room = new EscapeRoomDomain.EscapeRoom({
      id: editingRoomId || `room-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      name: $("#room-name").value,
      theme: $("#room-theme").value,
      difficulty: $("#room-difficulty").value,
      story: $("#room-story").value,
      timeLimit: Number($("#room-time").value),
      hintLimit: Number($("#room-hints").value),
      puzzles
    });
  } catch (error) {
    showToast(error.message);
    return;
  }
  const existingIndex = rooms.findIndex(item => item.id === room.id);
  if (existingIndex >= 0) rooms[existingIndex] = room;
  else rooms.unshift(room);
  if (!saveRooms()) return;
  renderRooms();
  showToast(existingIndex >= 0 ? "Escape room updated!" : "Escape room saved!");
  switchView("library");
}

function deleteRoom(id) {
  const room = rooms.find(item => item.id === id);
  if (!room || !window.confirm(`Delete "${room.name}"? This can't be undone.`)) return;
  const originalIndex = rooms.findIndex(item => item.id === id);
  rooms = rooms.filter(item => item.id !== id);
  if (!saveRooms()) {
    rooms.splice(originalIndex, 0, room);
    return;
  }
  renderRooms();
  showToast("Room deleted.");
}

function playRoom(id, mode = "standard") {
  const room = rooms.find(item => item.id === id);
  if (!room || !room.puzzles.length) {
    showToast("This room needs at least one puzzle to play.");
    return;
  }
  const easyMode = mode === "easy";
  stopTimer();
  activeRoomId = id;
  game = {
    index: 0,
    easyMode,
    hintsLeft: easyMode ? 5 : room.hintLimit,
    score: 0,
    secondsLeft: (room.timeLimit + (easyMode ? 3 : 0)) * 60,
    completed: false,
    interacting: false,
    player: { x: 400, y: 390, angle: -Math.PI / 2, radius: 13, speed: 190 },
    objects: room.puzzles.map((puzzle, index) => {
      const fallback = SCENE_DEFAULTS[index % SCENE_DEFAULTS.length];
      return {
        name: puzzle.object || fallback.name,
        icon: fallback.icon,
        x: fallback.x,
        y: fallback.y
      };
    })
  };
  if (sceneFrame) cancelAnimationFrame(sceneFrame);
  sceneKeys.clear();
  $("#player-room-name").textContent = easyMode ? `${room.name} · EASY MODE` : room.name;
  $("#player-story").textContent = room.story;
  $("#game-shell").classList.remove("hidden");
  $("#outcome-panel").classList.add("hidden");
  updateGame();
  switchView("player");
  sceneCanvas.focus({ preventScroll: true });
  timerInterval = setInterval(tick, 1000);
  sceneLastFrame = performance.now();
  sceneFrame = requestAnimationFrame(roomSceneLoop);
}

function updateGame() {
  const room = rooms.find(item => item.id === activeRoomId);
  if (!room || !game) return;
  const puzzle = room.puzzles[game.index];
  game.hintsUsedForPuzzle = 0;
  game.interacting = false;
  game.transitioning = false;
  $("#player-puzzle-type").textContent = puzzle.type.toUpperCase();
  $("#player-puzzle-number").textContent = `${String(game.index + 1).padStart(2, "0")} / ${String(room.puzzles.length).padStart(2, "0")}`;
  $("#player-puzzle-title").textContent = puzzle.title;
  $("#player-puzzle-prompt").textContent = puzzle.prompt;
  $("#progress-text").textContent = `PUZZLE ${game.index + 1} OF ${room.puzzles.length}`;
  $("#progress-fill").style.width = `${(game.index / room.puzzles.length) * 100}%`;
  $("#score-display").textContent = `${game.score} PTS`;
  $("#hint-count").textContent = `${game.hintsLeft} left`;
  $("#hint-button").disabled = true;
  $("#answer-input").value = "";
  $("#answer-feedback").classList.add("hidden");
  $("#puzzle-panel").classList.add("hidden");
  updateSceneStatus();
  drawRoomScene();
  updateTimerDisplay();
  sceneCanvas.focus({ preventScroll: true });
}

function updateSceneStatus() {
  if (!game) return;
  const object = game.objects[game.index];
  if (!object) return;
  $("#scene-objective").textContent = `OBJECT ${game.index + 1} / ${game.objects.length} · ${object.name.toUpperCase()}`;
  if (game.interacting) {
    $("#scene-status").textContent = `You found the ${object.name}. Solve its puzzle to continue.`;
    return;
  }
  const distance = Math.hypot(game.player.x - object.x, game.player.y - object.y);
  $("#scene-status").textContent = distance < 52
    ? `Press E to inspect the ${object.name}.`
    : `Walk to the highlighted ${object.name} and press E.`;
}

function interactWithSceneObject() {
  if (!game || game.completed || game.interacting) return;
  const object = game.objects[game.index];
  const distance = Math.hypot(game.player.x - object.x, game.player.y - object.y);
  if (distance > 52) {
    $("#scene-status").textContent = `Get closer to the ${object.name} to inspect it.`;
    return;
  }
  game.interacting = true;
  $("#puzzle-panel").classList.remove("hidden");
  const puzzle = rooms.find(room => room.id === activeRoomId).puzzles[game.index];
  $("#hint-button").disabled = game.hintsLeft <= 0 || !puzzle.hint;
  updateSceneStatus();
  $("#answer-input").focus({ preventScroll: true });
}

function submitAnswer(event) {
  event.preventDefault();
  if (!game || game.completed || !game.interacting || game.transitioning) return;
  const room = rooms.find(item => item.id === activeRoomId);
  const puzzle = room.puzzles[game.index];
  const feedback = $("#answer-feedback");
  if (puzzle.isCorrectAnswer($("#answer-input").value)) {
    game.transitioning = true;
    game.interacting = false;
    game.score += game.easyMode ? 400 : Math.max(100, 500 - game.hintsUsedForPuzzle * 100);
    feedback.textContent = "That's it. The next clue is yours.";
    feedback.classList.remove("hidden");
    feedback.classList.add("success");
    game.index += 1;
    $("#score-display").textContent = `${game.score} PTS`;
    if (game.index >= room.puzzles.length) {
      setTimeout(() => finishGame(true), 550);
    } else {
      setTimeout(() => updateGame(), 550);
    }
  } else {
    feedback.textContent = "Not quite. Give it another look.";
    feedback.classList.remove("hidden", "success");
    $("#answer-input").select();
  }
}

function showHint() {
  if (!game || !game.interacting || game.hintsLeft <= 0) return;
  const room = rooms.find(item => item.id === activeRoomId);
  const hint = room.puzzles[game.index].hint;
  if (!hint) {
    showToast("This puzzle doesn't have a hint yet.");
    return;
  }
  game.hintsLeft -= 1;
  game.hintsUsedForPuzzle = (game.hintsUsedForPuzzle || 0) + 1;
  $("#hint-count").textContent = `${game.hintsLeft} left`;
  $("#hint-button").disabled = game.hintsLeft <= 0;
  const feedback = $("#answer-feedback");
  feedback.textContent = `Hint: ${hint}`;
  feedback.classList.remove("hidden", "success");
}

function tick() {
  if (!game || game.completed) return;
  game.secondsLeft -= 1;
  updateTimerDisplay();
  if (game.secondsLeft <= 0) finishGame(false);
}

function updateTimerDisplay() {
  if (!game) return;
  const minutes = Math.floor(game.secondsLeft / 60);
  const seconds = game.secondsLeft % 60;
  $("#timer-display").textContent = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  $("#timer-pill").classList.toggle("urgent", game.secondsLeft <= 60);
}

function stopTimer() {
  if (timerInterval) clearInterval(timerInterval);
  timerInterval = null;
}

function finishGame(won) {
  if (!game || game.completed) return;
  game.completed = true;
  stopTimer();
  sceneKeys.clear();
  if (sceneFrame) cancelAnimationFrame(sceneFrame);
  sceneFrame = null;
  const room = rooms.find(item => item.id === activeRoomId);
  const panel = $("#outcome-panel");
  panel.classList.remove("hidden", "failed");
  $("#game-shell").classList.add("hidden");
  $("#progress-fill").style.width = won ? "100%" : `${(game.index / room.puzzles.length) * 100}%`;
  if (!won) panel.classList.add("failed");
  const timeBonus = won ? Math.floor(game.secondsLeft / 10) : 0;
  const finalScore = game.score + timeBonus;
  panel.innerHTML = won
    ? `<div class="outcome-icon">✳</div><h2>You're out. Nicely done.</h2><p>You cracked every clue and made it out of ${escapeHtml(room.name)} with time to spare.</p><div class="outcome-score">${finalScore} POINTS</div><button class="button button-dark" id="play-again">Play again <span>↻</span></button> <button class="button button-outline" id="return-rooms">All rooms</button>`
    : `<div class="outcome-icon">⌁</div><h2>Time got away from you.</h2><p>You solved ${game.index} of ${room.puzzles.length} puzzles. The room will be here when you're ready for another try.</p><div class="outcome-score">${game.score} POINTS</div><button class="button button-dark" id="play-again">Try again <span>↻</span></button> <button class="button button-outline" id="return-rooms">All rooms</button>`;
  $("#play-again").addEventListener("click", () => playRoom(room.id, game.easyMode ? "easy" : "standard"));
  $("#return-rooms").addEventListener("click", () => switchView("library"));
}

function setupRoomScene() {
  sceneCanvas = $("#room-canvas");
  sceneContext = sceneCanvas.getContext("2d");
  resizeRoomScene();
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function resizeRoomScene() {
  if (!sceneCanvas || !sceneContext) return;
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  sceneCanvas.width = Math.round(SCENE_WIDTH * ratio);
  sceneCanvas.height = Math.round(SCENE_HEIGHT * ratio);
  drawRoomScene();
}

function roomSceneLoop(now) {
  if (!game || game.completed || !$("#player-view").classList.contains("active")) {
    sceneFrame = null;
    return;
  }
  const dt = Math.min((now - sceneLastFrame) / 1000, 0.05);
  sceneLastFrame = now;
  moveRoomPlayer(dt);
  drawRoomScene();
  sceneFrame = requestAnimationFrame(roomSceneLoop);
}

function moveRoomPlayer(dt) {
  if (!game || game.completed) return;
  const horizontal = (sceneKeys.has("d") || sceneKeys.has("arrowright") ? 1 : 0) -
    (sceneKeys.has("a") || sceneKeys.has("arrowleft") ? 1 : 0);
  const vertical = (sceneKeys.has("s") || sceneKeys.has("arrowdown") ? 1 : 0) -
    (sceneKeys.has("w") || sceneKeys.has("arrowup") ? 1 : 0);
  const magnitude = Math.hypot(horizontal, vertical);
  if (!magnitude) return;
  const player = game.player;
  const vx = horizontal / magnitude * player.speed * dt;
  const vy = vertical / magnitude * player.speed * dt;
  player.angle = Math.atan2(vertical, horizontal);
  const nextX = clamp(player.x + vx, 27, SCENE_WIDTH - 27);
  if (!roomSceneCollision(nextX, player.y, player.radius)) player.x = nextX;
  const nextY = clamp(player.y + vy, 37, SCENE_HEIGHT - 30);
  if (!roomSceneCollision(player.x, nextY, player.radius)) player.y = nextY;
  updateSceneStatus();
}

function roomSceneCollision(x, y, radius) {
  return SCENE_SOLIDS.some(rect => {
    const closestX = clamp(x, rect.x, rect.x + rect.w);
    const closestY = clamp(y, rect.y, rect.y + rect.h);
    return Math.hypot(x - closestX, y - closestY) < radius;
  });
}

function drawRoomScene() {
  if (!sceneContext || !sceneCanvas) return;
  const ctx = sceneContext;
  ctx.save();
  ctx.setTransform(sceneCanvas.width / SCENE_WIDTH, 0, 0, sceneCanvas.height / SCENE_HEIGHT, 0, 0);
  ctx.clearRect(0, 0, SCENE_WIDTH, SCENE_HEIGHT);
  ctx.fillStyle = "#101018";
  ctx.fillRect(0, 0, SCENE_WIDTH, SCENE_HEIGHT);
  ctx.fillStyle = "#191923";
  ctx.fillRect(16, 24, SCENE_WIDTH - 32, SCENE_HEIGHT - 42);
  const moonlight = ctx.createRadialGradient(410, 45, 10, 410, 45, 330);
  moonlight.addColorStop(0, "rgba(132, 112, 165, .16)");
  moonlight.addColorStop(1, "rgba(132, 112, 165, 0)");
  ctx.fillStyle = moonlight;
  ctx.fillRect(16, 24, SCENE_WIDTH - 32, SCENE_HEIGHT - 42);
  ctx.strokeStyle = "#a99ac116";
  ctx.lineWidth = 1;
  for (let x = 25; x < SCENE_WIDTH - 20; x += 38) {
    ctx.beginPath(); ctx.moveTo(x, 26); ctx.lineTo(x, SCENE_HEIGHT - 19); ctx.stroke();
  }
  for (let y = 31; y < SCENE_HEIGHT - 15; y += 38) {
    ctx.beginPath(); ctx.moveTo(17, y); ctx.lineTo(SCENE_WIDTH - 17, y); ctx.stroke();
  }

  ctx.fillStyle = "#090910";
  ctx.fillRect(0, 0, SCENE_WIDTH, 17);
  ctx.fillStyle = "#493b52";
  ctx.fillRect(0, 17, SCENE_WIDTH, 7);
  ctx.fillStyle = "#253440";
  ctx.fillRect(70, 27, 105, 8);
  ctx.fillRect(345, 27, 110, 8);
  ctx.fillRect(625, 27, 105, 8);
  ctx.fillStyle = "#9c87c71c";
  ctx.fillRect(73, 30, 99, 11);
  ctx.fillRect(348, 30, 104, 11);
  ctx.fillRect(628, 30, 99, 11);
  ctx.strokeStyle = "#8b83a6";
  ctx.lineWidth = 3;
  [[70, 31, 105], [345, 31, 110], [625, 31, 105]].forEach(([x, y, width]) => {
    ctx.strokeRect(x, y, width, 15);
  });

  ctx.fillStyle = "#25202d";
  ctx.fillRect(20, 365, SCENE_WIDTH - 40, 55);
  ctx.fillStyle = "#302838";
  ctx.fillRect(25, 370, SCENE_WIDTH - 50, 45);
  ctx.fillStyle = "#55445f";
  ctx.fillRect(365, 402, 70, 18);
  ctx.fillStyle = "#3b3042";
  ctx.fillRect(371, 402, 58, 18);
  ctx.fillStyle = "#b299d0";
  ctx.fillRect(389, 407, 22, 3);

  SCENE_SOLIDS.forEach((rect, index) => {
    ctx.fillStyle = "#08080e88";
    ctx.fillRect(rect.x + 3, rect.y + 5, rect.w, rect.h);
    ctx.fillStyle = index === 1 ? "#413043" : "#302736";
    ctx.fillRect(rect.x, rect.y, rect.w, rect.h);
    ctx.strokeStyle = "#776183";
    ctx.lineWidth = 2;
    ctx.strokeRect(rect.x + 2, rect.y + 2, rect.w - 4, rect.h - 4);
    if (index === 1) {
      ctx.fillStyle = "#70556f";
      ctx.fillRect(rect.x + 9, rect.y + 8, rect.w - 18, 8);
      ctx.fillStyle = "#1c1822";
      ctx.fillRect(rect.x + 14, rect.y + 23, rect.w - 28, 54);
      ctx.strokeStyle = "#866c91";
      ctx.lineWidth = 2;
      ctx.strokeRect(rect.x + 14, rect.y + 23, rect.w - 28, 54);
      ctx.fillStyle = "#ad91cb";
      ctx.beginPath(); ctx.arc(rect.x + rect.w / 2, rect.y + 50, 3, 0, Math.PI * 2); ctx.fill();
    } else {
      ctx.strokeStyle = "#65536e";
      ctx.lineWidth = 2;
      for (let shelf = 1; shelf < 3; shelf += 1) {
        ctx.beginPath(); ctx.moveTo(rect.x + 8, rect.y + shelf * rect.h / 3); ctx.lineTo(rect.x + rect.w - 8, rect.y + shelf * rect.h / 3); ctx.stroke();
      }
    }
  });

  drawGhostWisp(ctx, 224 + Math.sin(performance.now() / 1700) * 13, 292, 0.9);
  drawGhostWisp(ctx, 574 + Math.sin(performance.now() / 2100 + 1) * 16, 158, 0.65);

  if (game) {
    const activeIndex = game.index;
    game.objects.forEach((object, index) => drawRoomObject(ctx, object, index === activeIndex, index));
    drawRoomPlayer(ctx, game.player);
  } else {
    drawRoomPlayer(ctx, { x: 400, y: 390, angle: -Math.PI / 2, radius: 13 });
  }
  ctx.restore();
}

function drawGhostWisp(ctx, x, y, scale) {
  const drift = Math.sin(performance.now() / 380 + x) * 3;
  ctx.save();
  ctx.translate(x, y + drift);
  ctx.scale(scale, scale);
  ctx.shadowColor = "#c4a4ef";
  ctx.shadowBlur = 18;
  ctx.fillStyle = "#bba5dc20";
  ctx.beginPath();
  ctx.moveTo(0, -15);
  ctx.bezierCurveTo(13, -15, 17, -3, 15, 8);
  ctx.lineTo(9, 5);
  ctx.lineTo(3, 10);
  ctx.lineTo(-3, 5);
  ctx.lineTo(-9, 10);
  ctx.lineTo(-15, 5);
  ctx.bezierCurveTo(-17, -5, -12, -15, 0, -15);
  ctx.fill();
  ctx.shadowBlur = 5;
  ctx.fillStyle = "#dfd1f488";
  ctx.beginPath(); ctx.arc(-5, -2, 1.4, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(5, -2, 1.4, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

function drawRoomObject(ctx, object, active, index) {
  const pulse = active ? 1 + Math.sin(performance.now() / 260) * 0.12 : 1;
  ctx.save();
  ctx.translate(object.x, object.y);
  if (active) {
    ctx.shadowColor = "#bb8eff";
    ctx.shadowBlur = 24;
    ctx.fillStyle = "#b38ae533";
  } else {
    ctx.fillStyle = "#aaa0c31d";
  }
  ctx.beginPath();
  ctx.arc(0, 0, 29 * pulse, 0, Math.PI * 2);
  ctx.fill();
  ctx.shadowBlur = 0;
  ctx.strokeStyle = active ? "#c39aff" : "#8f88a288";
  ctx.lineWidth = active ? 2 : 1;
  ctx.beginPath();
  ctx.arc(0, 0, 22 * pulse, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = active ? "#ddd0f4" : "#302b3a";
  ctx.strokeStyle = active ? "#b98bfa" : "#665d76";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.roundRect(-15, -15, 30, 30, 8);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = active ? "#55436e" : "#a89fba";
  ctx.font = "18px Manrope, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(object.icon, 0, 1);
  ctx.font = "10px 'DM Sans', sans-serif";
  const label = object.name.length > 21 ? `${object.name.slice(0, 19)}…` : object.name;
  const width = Math.max(70, ctx.measureText(label).width + 16);
  ctx.fillStyle = active ? "#33263feF" : "#15141bc9";
  ctx.beginPath();
  ctx.roundRect(-width / 2, 28, width, 20, 5);
  ctx.fill();
  ctx.fillStyle = "#e9e1f3";
  ctx.fillText(label, 0, 38);
  if (active) {
    ctx.fillStyle = "#dfcaff";
    ctx.font = "8px 'DM Mono', monospace";
    ctx.fillText(`CLUE ${String(index + 1).padStart(2, "0")}`, 0, -30);
  }
  ctx.restore();
}

function drawRoomPlayer(ctx, player) {
  ctx.save();
  ctx.translate(player.x, player.y);
  ctx.fillStyle = "#05050b99";
  ctx.beginPath(); ctx.ellipse(2, 12, 14, 7, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#639c9a";
  ctx.beginPath(); ctx.arc(0, 1, 15, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = "#e5dcf2";
  ctx.lineWidth = 2.5;
  ctx.stroke();
  ctx.rotate(player.angle);
  ctx.fillStyle = "#e2d0bd";
  ctx.beginPath(); ctx.arc(2, -3, 8, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#385f64";
  ctx.beginPath(); ctx.roundRect(-9, 3, 19, 11, 4); ctx.fill();
  ctx.fillStyle = "#342d40";
  ctx.beginPath(); ctx.arc(4, -4, 1.5, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
  ctx.fillStyle = "#36565feF";
  ctx.beginPath(); ctx.roundRect(player.x - 15, player.y - 32, 30, 12, 4); ctx.fill();
  ctx.fillStyle = "#e5f4ed";
  ctx.font = "7px 'DM Mono', monospace";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("YOU", player.x, player.y - 26);
}

function handleRoomKeyDown(event) {
  if (!$("#player-view").classList.contains("active") || !game || game.completed) return;
  if (event.target.matches("input, textarea, select, button")) return;
  const key = event.key.toLowerCase();
  const movementKeys = ["w", "a", "s", "d", "arrowup", "arrowdown", "arrowleft", "arrowright"];
  if (movementKeys.includes(key)) {
    event.preventDefault();
    sceneKeys.add(key);
  } else if (key === "e" && !event.repeat) {
    event.preventDefault();
    interactWithSceneObject();
  }
}

function handleRoomKeyUp(event) {
  sceneKeys.delete(event.key.toLowerCase());
}

function wireRoomSceneEvents() {
  document.addEventListener("keydown", handleRoomKeyDown);
  document.addEventListener("keyup", handleRoomKeyUp);
  window.addEventListener("blur", () => sceneKeys.clear());
  window.addEventListener("resize", resizeRoomScene);
  sceneCanvas.addEventListener("pointerdown", () => sceneCanvas.focus());
  const keyByControl = { up: "arrowup", down: "arrowdown", left: "arrowleft", right: "arrowright" };
  $$("[data-scene-control]").forEach(button => {
    const control = button.dataset.sceneControl;
    if (control === "interact") {
      button.addEventListener("click", interactWithSceneObject);
      return;
    }
    const key = keyByControl[control];
    button.addEventListener("pointerdown", event => {
      event.preventDefault();
      sceneKeys.add(key);
    });
    ["pointerup", "pointercancel", "pointerleave"].forEach(type =>
      button.addEventListener(type, () => sceneKeys.delete(key))
    );
  });
}

function wireEvents() {
  $$(".nav-item").forEach(item => item.addEventListener("click", () => {
    if (item.dataset.view === "creator") startNewRoom();
    else switchView(item.dataset.view);
  }));
  $$("[data-go]").forEach(button => button.addEventListener("click", () => {
    if (button.dataset.go === "creator") startNewRoom();
    else switchView(button.dataset.go);
  }));
  $("#top-create").addEventListener("click", startNewRoom);
  $("#export-rooms").addEventListener("click", exportRoomBackup);
  $("#import-rooms").addEventListener("change", importRoomBackup);
  $("#cancel-edit").addEventListener("click", () => switchView("library"));
  $("#add-puzzle").addEventListener("click", () => addPuzzle());
  $("#room-form").addEventListener("submit", submitRoom);
  $("#answer-form").addEventListener("submit", submitAnswer);
  $("#hint-button").addEventListener("click", showHint);
  $("#leave-game").addEventListener("click", () => {
    stopTimer();
    sceneKeys.clear();
    if (sceneFrame) cancelAnimationFrame(sceneFrame);
    sceneFrame = null;
    game = null;
    switchView("library");
  });
  $("#room-search").addEventListener("input", renderRooms);
  $("#difficulty-filter").addEventListener("change", renderRooms);
  ["room-name", "room-theme", "room-difficulty", "room-story", "room-time", "room-hints"].forEach(id => {
    $(`#${id}`).addEventListener("input", updatePreview);
    $(`#${id}`).addEventListener("change", updatePreview);
  });
  document.addEventListener("click", event => {
    const playButton = event.target.closest("[data-play]");
    const easyPlayButton = event.target.closest("[data-play-easy]");
    const editButton = event.target.closest("[data-edit]");
    const deleteButton = event.target.closest("[data-delete]");
    if (playButton) playRoom(playButton.dataset.play);
    if (easyPlayButton) playRoom(easyPlayButton.dataset.playEasy, "easy");
    if (editButton) editRoom(editButton.dataset.edit);
    if (deleteButton) deleteRoom(deleteButton.dataset.delete);
  });
}

renderRooms();
wireEvents();
setupRoomScene();
wireRoomSceneEvents();
