const assert = require("node:assert/strict");
const test = require("node:test");

require("../domain.js");

const { EscapeRoom, Puzzle, RoomRepository } = globalThis.EscapeRoomDomain;

function makeRoom(overrides = {}) {
  return new EscapeRoom({
    id: "room-test",
    name: "The Fogbound House",
    theme: "Horror",
    difficulty: "Medium",
    story: "A ghost guards the old house.",
    timeLimit: 15,
    hintLimit: 3,
    puzzles: [{
      type: "Riddle",
      title: "The clock",
      prompt: "What keeps time?",
      object: "Hall clock",
      answer: "clock",
      hint: "It has hands."
    }],
    ...overrides
  });
}

class MemoryStorage {
  constructor() {
    this.items = new Map();
  }

  getItem(key) {
    return this.items.has(key) ? this.items.get(key) : null;
  }

  setItem(key, value) {
    this.items.set(key, value);
  }
}

test("puzzles validate answers case-insensitively and ignore punctuation", () => {
  const puzzle = new Puzzle({
    type: "Cipher",
    title: "The note",
    prompt: "Read the note.",
    answer: "Mid-night",
    hint: ""
  });

  assert.equal(puzzle.isCorrectAnswer(" MID NIGHT! "), true);
  assert.equal(puzzle.isCorrectAnswer("sunrise"), false);
  assert.equal(puzzle.isCorrectAnswer("!!!"), false);
});

test("room and puzzle constructors reject invalid required fields and limits", () => {
  assert.throws(() => new Puzzle({ type: "Riddle", title: "", prompt: "Read.", answer: "key" }), /Puzzle title is required/);
  assert.throws(() => makeRoom({ timeLimit: 0 }), /between 1 and 180/);
  assert.throws(() => makeRoom({ puzzles: [] }), /at least one puzzle/);
});

test("room repository persists and reloads validated room instances", () => {
  const storage = new MemoryStorage();
  const repository = new RoomRepository("rooms", storage);
  const room = makeRoom();

  repository.save([room]);
  const loaded = repository.load();

  assert.equal(loaded.length, 1);
  assert.ok(loaded[0] instanceof EscapeRoom);
  assert.ok(loaded[0].puzzles[0] instanceof Puzzle);
  assert.equal(loaded[0].puzzles[0].object, "Hall clock");
  assert.equal(loaded[0].puzzles[0].isCorrectAnswer("clock"), true);
});

test("room repository reports malformed or invalid saved data", () => {
  const storage = new MemoryStorage();
  const repository = new RoomRepository("rooms", storage);

  storage.setItem("rooms", "{broken json");
  assert.throws(() => repository.load(), SyntaxError);

  storage.setItem("rooms", JSON.stringify([{ id: "bad-room" }]));
  assert.throws(() => repository.load(), /Saved room 1 is invalid/);
});
