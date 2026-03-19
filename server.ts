import express from 'express';
import cors from 'cors';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { getDb } from './db';
import path from 'path';
import { createServer as createViteServer } from 'vite';

const JWT_SECRET = 'hospital-system-secret-key';

async function startServer() {
  const app = express();
  const db = await getDb();

  app.use(cors());
  app.use(express.json());

  // --- Auth Routes ---
  app.post('/api/auth/register', async (req, res) => {
    const { name, email, password, role } = req.body;
    try {
      const hashedPassword = await bcrypt.hash(password, 10);
      db.prepare(
        'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)'
      ).run(name, email, hashedPassword, role || 'Patient');
      res.status(201).json({ message: 'User registered successfully' });
    } catch (error) {
      res.status(400).json({ error: 'Email already exists' });
    }
  });

  app.post('/api/auth/login', async (req, res) => {
    const { email, password } = req.body;
    const user = db.prepare('SELECT * FROM users WHERE email = ?').get(email);
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    const token = jwt.sign({ id: user.id, role: user.role, name: user.name }, JWT_SECRET, { expiresIn: '1h' });
    res.json({ token, user: { id: user.id, name: user.name, role: user.role } });
  });

  // --- Middleware ---
  const authenticate = (req: any, res: any, next: any) => {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) return res.status(401).json({ error: 'Unauthorized' });
    try {
      const decoded = jwt.verify(token, JWT_SECRET);
      req.user = decoded;
      next();
    } catch (error) {
      res.status(401).json({ error: 'Invalid token' });
    }
  };

  const isAdmin = (req: any, res: any, next: any) => {
    if (req.user.role !== 'Admin') return res.status(403).json({ error: 'Forbidden' });
    next();
  };

  // --- Doctor Routes ---
  app.get('/api/doctors', async (req, res) => {
    const doctors = db.prepare('SELECT * FROM doctors').all();
    res.json(doctors);
  });

  app.post('/api/doctors', authenticate, isAdmin, async (req, res) => {
    const { name, specialization, availableFrom, availableTo } = req.body;
    db.prepare(
      'INSERT INTO doctors (name, specialization, availableFrom, availableTo) VALUES (?, ?, ?, ?)'
    ).run(name, specialization, availableFrom, availableTo);
    res.status(201).json({ message: 'Doctor added successfully' });
  });

  // --- Appointment Routes ---
  app.get('/api/appointments', authenticate, async (req: any, res) => {
    let appointments;
    if (req.user.role === 'Admin') {
      appointments = db.prepare(`
        SELECT a.*, u.name as patientName, d.name as doctorName 
        FROM appointments a
        JOIN users u ON a.patientId = u.id
        JOIN doctors d ON a.doctorId = d.id
      `).all();
    } else {
      appointments = db.prepare(`
        SELECT a.*, d.name as doctorName 
        FROM appointments a
        JOIN doctors d ON a.doctorId = d.id
        WHERE a.patientId = ?
      `).all(req.user.id);
    }
    res.json(appointments);
  });

  app.post('/api/appointments', authenticate, async (req: any, res) => {
    const { doctorId, appointmentDate, appointmentTime } = req.body;
    const patientId = req.user.id;

    // Conflict check
    const conflict = db.prepare(
      'SELECT * FROM appointments WHERE doctorId = ? AND appointmentDate = ? AND appointmentTime = ?'
    ).get(doctorId, appointmentDate, appointmentTime);

    if (conflict) {
      return res.status(400).json({ error: 'Doctor is already booked for this time slot' });
    }

    db.prepare(
      'INSERT INTO appointments (patientId, doctorId, appointmentDate, appointmentTime) VALUES (?, ?, ?, ?)'
    ).run(patientId, doctorId, appointmentDate, appointmentTime);
    res.status(201).json({ message: 'Appointment booked successfully' });
  });

  // --- Vite Integration ---
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(3000, '0.0.0.0', () => {
    console.log('Server running on http://localhost:3000');
  });
}

startServer();
