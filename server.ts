import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import express from 'express';
import type { Request, Response, NextFunction } from 'express';
import multer from 'multer';

const PORT = Number(process.env.PORT) || 3000;
const ROOT_DIR = process.cwd();
const DATA_DIR = path.join(ROOT_DIR, 'data');
const DB_FILE = path.join(DATA_DIR, 'studio-db.json');
const UPLOADS_DIR = path.join(ROOT_DIR, 'uploads');

// Required studio user name to add or remove videos and posters
const STUDIO_UPLOAD_USERNAME = process.env.STUDIO_UPLOAD_USERNAME || '3969';

fs.mkdirSync(DATA_DIR, { recursive: true });
fs.mkdirSync(UPLOADS_DIR, { recursive: true });

interface StudioWorkRecord {
  id: string;
  kind: 'video' | 'poster';
  title: string;
  category: string;
  format: string;
  durationOrSize: string;
  client: string;
  description: string;
  mediaUrl: string;
  isLocalUpload: boolean;
  mimeType: string;
  createdAt: string;
}

interface RealReviewRecord {
  id: string;
  authorName: string;
  roleOrProject: string;
  service: string;
  rating: number;
  quote: string;
  createdAt: string;
}

interface StudioDatabase {
  works: StudioWorkRecord[];
  reviews: RealReviewRecord[];
}

function readDb(): StudioDatabase {
  if (!fs.existsSync(DB_FILE)) {
    const emptyDb: StudioDatabase = { works: [], reviews: [] };
    fs.writeFileSync(DB_FILE, JSON.stringify(emptyDb, null, 2));
    return emptyDb;
  }
  try {
    const raw = fs.readFileSync(DB_FILE, 'utf8');
    const parsed = JSON.parse(raw) as Partial<StudioDatabase>;
    return {
      works: Array.isArray(parsed.works) ? parsed.works : [],
      reviews: Array.isArray(parsed.reviews) ? parsed.reviews : [],
    };
  } catch {
    return { works: [], reviews: [] };
  }
}

function writeDb(db: StudioDatabase): void {
  const tmpFile = `${DB_FILE}.tmp`;
  fs.writeFileSync(tmpFile, JSON.stringify(db, null, 2));
  fs.renameSync(tmpFile, DB_FILE);
}

function isAuthorizedStudioUser(rawUsername: unknown): boolean {
  if (typeof rawUsername !== 'string') return false;
  const candidate = rawUsername.trim();
  const a = Buffer.from(candidate, 'utf8');
  const b = Buffer.from(STUDIO_UPLOAD_USERNAME, 'utf8');
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

function requireStudioUsernameHeader(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  const headerUser = req.headers['x-studio-user'];
  if (!isAuthorizedStudioUser(headerUser)) {
    res.status(403).json({
      error: 'Invalid user name. Only the authorized studio user name can add or remove videos and posters.',
    });
    return;
  }
  next();
}

function sanitizeSafeUrl(rawUrl: string): string | null {
  try {
    const parsed = new URL(rawUrl.trim());
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

const ALLOWED_VIDEO_MIMES = new Set([
  'video/mp4',
  'video/webm',
  'video/quicktime',
  'video/x-m4v',
]);

const ALLOWED_IMAGE_MIMES = new Set([
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
]);

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    cb(null, UPLOADS_DIR);
  },
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase().replace(/[^.a-z0-9]/g, '');
    const safeExt = ext || '.bin';
    cb(null, `${Date.now()}-${crypto.randomUUID()}${safeExt}`);
  },
});

const upload = multer({
  storage,
  limits: {
    fileSize: 100 * 1024 * 1024, // 100 MB max
  },
  fileFilter: (_req, file, cb) => {
    if (ALLOWED_VIDEO_MIMES.has(file.mimetype) || ALLOWED_IMAGE_MIMES.has(file.mimetype)) {
      cb(null, true);
    } else {
      cb(
        new Error(
          'Unsupported file format. Upload MP4, WebM, MOV videos or JPG, PNG, WebP poster images.'
        )
      );
    }
  },
});

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);

  app.use(express.json({ limit: '2mb' }));

  // Serve real uploaded studio files
  app.use('/uploads', express.static(UPLOADS_DIR));

  // --- STUDIO WORKS (VIDEOS & POSTERS — REQUIRES USER NAME "3969") ---
  app.get('/api/works', (_req: Request, res: Response) => {
    const db = readDb();
    const works = [...db.works].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
    res.json({ works });
  });

  app.post(
    '/api/works',
    requireStudioUsernameHeader,
    (req: Request, res: Response, next: NextFunction) => {
      upload.single('media')(req, res, (err: unknown) => {
        if (err) {
          const message =
            err instanceof Error ? err.message : 'File upload failed. Please try again.';
          res.status(400).json({ error: message });
          return;
        }
        next();
      });
    },
    (req: Request, res: Response) => {
      const studioUsername = req.body?.studioUsername ?? req.headers['x-studio-user'];
      if (!isAuthorizedStudioUser(studioUsername)) {
        if (req.file) fs.unlinkSync(req.file.path);
        res.status(403).json({
          error: 'Invalid user name. Only the authorized studio user name can add videos and posters.',
        });
        return;
      }

      const kindRaw = String(req.body?.kind ?? '').trim();
      const kind = kindRaw === 'video' || kindRaw === 'poster' ? kindRaw : null;
      const title = String(req.body?.title ?? '').trim();
      const category = String(req.body?.category ?? '').trim();
      const format = String(req.body?.format ?? '').trim();
      const durationOrSize = String(req.body?.durationOrSize ?? '').trim();
      const client = String(req.body?.client ?? '').trim();
      const description = String(req.body?.description ?? '').trim();
      const externalUrlRaw = String(req.body?.externalUrl ?? '').trim();

      if (!kind) {
        if (req.file) fs.unlinkSync(req.file.path);
        res.status(400).json({ error: 'Work type must be either video or poster.' });
        return;
      }
      if (title.length < 2 || title.length > 120) {
        if (req.file) fs.unlinkSync(req.file.path);
        res.status(400).json({ error: 'Please provide a valid title (2–120 characters).' });
        return;
      }
      if (!category) {
        if (req.file) fs.unlinkSync(req.file.path);
        res.status(400).json({ error: 'Please select a service category.' });
        return;
      }

      let mediaUrl = '';
      let isLocalUpload = false;
      let mimeType = '';

      if (req.file) {
        const isVideoMime = ALLOWED_VIDEO_MIMES.has(req.file.mimetype);
        const isImageMime = ALLOWED_IMAGE_MIMES.has(req.file.mimetype);
        if ((kind === 'video' && !isVideoMime) || (kind === 'poster' && !isImageMime)) {
          fs.unlinkSync(req.file.path);
          res.status(400).json({
            error:
              kind === 'video'
                ? 'Please upload an MP4, WebM, or MOV file for videos.'
                : 'Please upload a JPG, PNG, or WebP file for posters.',
          });
          return;
        }
        mediaUrl = `/uploads/${req.file.filename}`;
        isLocalUpload = true;
        mimeType = req.file.mimetype;
      } else if (externalUrlRaw) {
        const safeUrl = sanitizeSafeUrl(externalUrlRaw);
        if (!safeUrl) {
          res.status(400).json({ error: 'Please provide a valid https:// or http:// media URL.' });
          return;
        }
        mediaUrl = safeUrl;
        mimeType = kind === 'video' ? 'video/mp4' : 'image/jpeg';
      } else {
        res.status(400).json({
          error: 'Please upload a real file or provide a valid media URL.',
        });
        return;
      }

      const db = readDb();
      const newWork: StudioWorkRecord = {
        id: crypto.randomUUID(),
        kind,
        title,
        category,
        format: format || (kind === 'video' ? '4K Edit' : 'High-Res Poster'),
        durationOrSize: durationOrSize || (kind === 'video' ? 'Reel' : 'Print & Social'),
        client: client || '-zYd_eDITZz...- Studio',
        description: description || `${category} crafted by -zYd_eDITZz...- Studio.`,
        mediaUrl,
        isLocalUpload,
        mimeType,
        createdAt: new Date().toISOString(),
      };

      db.works.unshift(newWork);
      writeDb(db);

      res.status(201).json({ work: newWork });
    }
  );

  app.delete(
    '/api/works/:id',
    requireStudioUsernameHeader,
    (req: Request, res: Response) => {
      const workId = String(req.params.id ?? '');
      const db = readDb();
      const idx = db.works.findIndex((w) => w.id === workId);
      if (idx === -1) {
        res.status(404).json({ error: 'Work item not found.' });
        return;
      }
      const [removed] = db.works.splice(idx, 1);
      writeDb(db);

      if (removed.isLocalUpload && removed.mediaUrl.startsWith('/uploads/')) {
        const fileName = path.basename(removed.mediaUrl);
        const filePath = path.join(UPLOADS_DIR, fileName);
        if (fs.existsSync(filePath)) {
          fs.unlinkSync(filePath);
        }
      }

      res.json({ ok: true });
    }
  );

  // --- REAL CUSTOMER REVIEWS (OPEN TO ALL VISITORS — NO SIGN IN) ---
  app.get('/api/reviews', (_req: Request, res: Response) => {
    const db = readDb();
    const reviews = [...db.reviews].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
    res.json({ reviews });
  });

  app.post('/api/reviews', (req: Request, res: Response) => {
    const authorName = String(req.body?.authorName ?? '').trim();
    const service = String(req.body?.service ?? '').trim();
    const roleOrProject = String(req.body?.roleOrProject ?? '').trim();
    const quote = String(req.body?.quote ?? '').trim();
    const ratingNum = Number(req.body?.rating);

    if (authorName.length < 2 || authorName.length > 80) {
      res.status(400).json({ error: 'Please enter your name (2–80 characters).' });
      return;
    }
    if (!service || service.length > 100) {
      res.status(400).json({ error: 'Please choose which service you used.' });
      return;
    }
    if (!Number.isInteger(ratingNum) || ratingNum < 1 || ratingNum > 5) {
      res.status(400).json({ error: 'Rating must be between 1 and 5 stars.' });
      return;
    }
    if (quote.length < 10 || quote.length > 800) {
      res.status(400).json({ error: 'Please write your review (10–800 characters).' });
      return;
    }

    const db = readDb();
    const newReview: RealReviewRecord = {
      id: crypto.randomUUID(),
      authorName,
      roleOrProject: roleOrProject.slice(0, 100) || 'Client',
      service,
      rating: ratingNum,
      quote,
      createdAt: new Date().toISOString(),
    };

    db.reviews.unshift(newReview);
    writeDb(db);

    res.status(201).json({ review: newReview });
  });

  // --- VITE MIDDLEWARE IN DEV / STATIC DIST IN PROD ---
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.join(ROOT_DIR, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`-zYd_eDITZz...- studio server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start studio server:', err);
  process.exit(1);
});
