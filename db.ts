import Database from 'better-sqlite3';
import path from 'path';

let db: any = null;

export async function getDb() {
  if (db) return db;

  db = new Database(path.join(process.cwd(), 'hospital.db'));

  // Create tables
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      role TEXT CHECK(role IN ('Admin', 'Patient')) NOT NULL
    );

    CREATE TABLE IF NOT EXISTS doctors (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      specialization TEXT NOT NULL,
      availableFrom TEXT NOT NULL,
      availableTo TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS appointments (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      patientId INTEGER NOT NULL,
      doctorId INTEGER NOT NULL,
      appointmentDate TEXT NOT NULL,
      appointmentTime TEXT NOT NULL,
      status TEXT DEFAULT 'Scheduled',
      FOREIGN KEY (patientId) REFERENCES users(id),
      FOREIGN KEY (doctorId) REFERENCES doctors(id)
    );
  `);

  // Seed initial doctors if empty
  const doctorCount = db.prepare('SELECT COUNT(*) as count FROM doctors').get();
  if (doctorCount.count === 0) {
    const insert = db.prepare('INSERT INTO doctors (name, specialization, availableFrom, availableTo) VALUES (?, ?, ?, ?)');
    insert.run('Dr. Smith', 'Cardiology', '09:00', '17:00');
    insert.run('Dr. Johnson', 'Neurology', '10:00', '18:00');
    insert.run('Dr. Williams', 'Pediatrics', '08:00', '16:00');
    insert.run('Dr. Brown', 'Dermatology', '09:00', '15:00');
  }

  return db;
}
