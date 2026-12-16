(function (root) {
  const PUZZLE_TYPES = ["Riddle", "Cipher", "Math", "Sequence", "Word scramble", "Code lock"];
  const THEMES = ["Mystery", "Adventure", "Sci-fi", "Horror", "Fantasy", "Heist", "Custom"];
  const DIFFICULTIES = ["Easy", "Medium", "Hard"];

  function requiredText(value, label, maxLength) {
    if (typeof value !== "string" || !value.trim()) {
      throw new Error(`${label} is required.`);
    }
    const text = value.trim();
    if (text.length > maxLength) {
      throw new Error(`${label} must be ${maxLength} characters or fewer.`);
    }
    return text;
  }

  function normalizeAnswer(value) {
    return typeof value === "string" ? value.toLocaleLowerCase().trim().replace(/[^a-z0-9]/g, "") : "";
  }

  class Puzzle {
    constructor(data) {
      if (!data || typeof data !== "object") throw new Error("Puzzle data is required.");
      if (!PUZZLE_TYPES.includes(data.type)) throw new Error("Choose a supported puzzle type.");
      this.type = data.type;
      this.title = requiredText(data.title, "Puzzle title", 70);
      this.prompt = requiredText(data.prompt, "Puzzle prompt", 500);
      this.object = typeof data.object === "string" ? data.object.trim() : "";
      if (this.object.length > 35) throw new Error("Scene object must be 35 characters or fewer.");
      this.answer = requiredText(data.answer, "Puzzle answer", 100);
      if (!normalizeAnswer(this.answer)) throw new Error("Puzzle answer must contain a letter or number.");
      this.hint = typeof data.hint === "string" ? data.hint.trim() : "";
      if (this.hint.length > 180) throw new Error("Puzzle hint must be 180 characters or fewer.");
    }

    isCorrectAnswer(value) {
      return normalizeAnswer(value) !== "" && normalizeAnswer(value) === normalizeAnswer(this.answer);
    }

    toJSON() {
      return {
        type: this.type,
        title: this.title,
        prompt: this.prompt,
        object: this.object,
        answer: this.answer,
        hint: this.hint
      };
    }
  }

  class EscapeRoom {
    constructor(data) {
      if (!data || typeof data !== "object") throw new Error("Escape room data is required.");
      this.id = requiredText(data.id, "Room ID", 120);
      this.name = requiredText(data.name, "Room name", 60);
      if (!THEMES.includes(data.theme)) throw new Error("Choose a supported room theme.");
      if (!DIFFICULTIES.includes(data.difficulty)) throw new Error("Choose a supported difficulty.");
      this.theme = data.theme;
      this.difficulty = data.difficulty;
      this.story = requiredText(data.story, "Storyline", 400);
      if (!Number.isInteger(data.timeLimit) || data.timeLimit < 1 || data.timeLimit > 180) {
        throw new Error("Time limit must be between 1 and 180 minutes.");
      }
      if (!Number.isInteger(data.hintLimit) || data.hintLimit < 0 || data.hintLimit > 10) {
        throw new Error("Hints must be between 0 and 10.");
      }
      if (!Array.isArray(data.puzzles) || data.puzzles.length === 0) {
        throw new Error("Add at least one puzzle.");
      }
      this.timeLimit = data.timeLimit;
      this.hintLimit = data.hintLimit;
      this.puzzles = data.puzzles.map(puzzle => puzzle instanceof Puzzle ? puzzle : new Puzzle(puzzle));
    }

    toJSON() {
      return {
        id: this.id,
        name: this.name,
        theme: this.theme,
        difficulty: this.difficulty,
        story: this.story,
        timeLimit: this.timeLimit,
        hintLimit: this.hintLimit,
        puzzles: this.puzzles.map(puzzle => puzzle.toJSON())
      };
    }
  }

  class RoomRepository {
    constructor(key, storage) {
      this.key = requiredText(key, "Storage key", 120);
      this.storage = storage || null;
    }

    getStorage() {
      const storage = this.storage || root.localStorage;
      if (!storage || typeof storage.getItem !== "function" || typeof storage.setItem !== "function") {
        throw new Error("Browser storage is not available.");
      }
      return storage;
    }

    load() {
      const raw = this.getStorage().getItem(this.key);
      if (raw === null) return null;
      const records = JSON.parse(raw);
      if (!Array.isArray(records)) throw new Error("Saved room data must be a list.");
      return records.map((record, index) => {
        try {
          return new EscapeRoom(record);
        } catch (error) {
          throw new Error(`Saved room ${index + 1} is invalid: ${error.message}`);
        }
      });
    }

    save(rooms) {
      if (!Array.isArray(rooms)) throw new Error("Rooms must be saved as a list.");
      const records = rooms.map(room => room instanceof EscapeRoom ? room.toJSON() : new EscapeRoom(room).toJSON());
      this.getStorage().setItem(this.key, JSON.stringify(records));
    }
  }

  root.EscapeRoomDomain = Object.freeze({ Puzzle, EscapeRoom, RoomRepository });
})(globalThis);
