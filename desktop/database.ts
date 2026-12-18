import { DatabaseSync } from "node:sqlite";

export function transaction<T>(db: DatabaseSync, run: () => T) {
  db.exec("BEGIN IMMEDIATE");
  try {
    const result = run();
    db.exec("COMMIT");
    return result;
  } catch (error) {
    if (db.isTransaction) db.exec("ROLLBACK");
    throw error;
  }
}

export function openDatabase(path: string) {
  const db = new DatabaseSync(path, { enableForeignKeyConstraints: true, timeout: 5000 });
  try {
    transaction(db, () => {
      const version = db.prepare("PRAGMA user_version").get()?.user_version;
      if (version === 1) return;
      if (version !== 0 || db.prepare("SELECT 1 FROM sqlite_schema WHERE type = 'table'").get()) {
        throw new Error("Unrecognized desktop database");
      }
      db.exec(`
        CREATE TABLE team (
          id INTEGER PRIMARY KEY,
          name TEXT NOT NULL CHECK (length(trim(name)) BETWEEN 1 AND 80),
          direction TEXT NOT NULL DEFAULT '' CHECK (length(direction) <= 100),
          code TEXT UNIQUE NOT NULL CHECK (length(code) = 12)
        ) STRICT;

        CREATE TABLE account (
          id INTEGER PRIMARY KEY,
          email TEXT NOT NULL UNIQUE COLLATE NOCASE,
          name TEXT NOT NULL CHECK (length(trim(name)) BETWEEN 1 AND 80),
          salt BLOB NOT NULL CHECK (length(salt) = 16),
          digest BLOB NOT NULL CHECK (length(digest) = 64),
          kind TEXT NOT NULL CHECK (kind IN ('tutor', 'business')),
          teamId INTEGER NOT NULL REFERENCES team(id) ON DELETE RESTRICT,
          role TEXT NOT NULL CHECK (role IN ('admin', 'tutor')),
          subjects TEXT NOT NULL CHECK (json_type(subjects) = 'array'),
          CHECK (kind <> 'business' OR role = 'admin'),
          CHECK (kind <> 'tutor' OR json_array_length(subjects) > 0)
        ) STRICT;
        CREATE UNIQUE INDEX team_admin ON account(teamId) WHERE role = 'admin';
        CREATE INDEX team_members ON account(teamId);

        CREATE TABLE entry (
          id TEXT PRIMARY KEY,
          authorId INTEGER NOT NULL REFERENCES account(id) ON DELETE RESTRICT,
          type TEXT NOT NULL CHECK (type IN ('income', 'expense')),
          kopecks INTEGER NOT NULL CHECK (kopecks BETWEEN 1 AND 99999999999),
          day TEXT NOT NULL CHECK (length(day) = 10 AND day IS date(day)),
          description TEXT NOT NULL CHECK (length(description) <= 160)
        ) STRICT;
        CREATE INDEX author_entries ON entry(authorId, day);
        PRAGMA user_version = 1;
      `);
    });
    return db;
  } catch (error) {
    db.close();
    throw error;
  }
}
