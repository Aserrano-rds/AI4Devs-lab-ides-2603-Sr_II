import request from 'supertest';
import path from 'path';
import fs from 'fs';
import { app } from '../index';
import prisma from '../index';

const UPLOAD_DIR = path.join(__dirname, '../../uploads/cvs');

const validCandidate = {
  firstName: 'Ana',
  lastName: 'Martínez',
  email: 'ana.martinez@example.com',
  phone: '+34 611 222 333',
  address: 'Calle Test 1, Madrid',
};

const fixturesDir = path.join(__dirname, '__fixtures__');
const pdfPath = path.join(fixturesDir, 'test.pdf');
const docxPath = path.join(fixturesDir, 'test.docx');
const txtPath = path.join(fixturesDir, 'test.txt');

beforeAll(() => {
  if (!fs.existsSync(fixturesDir)) {
    fs.mkdirSync(fixturesDir, { recursive: true });
  }
  // Create minimal test fixture files
  fs.writeFileSync(pdfPath, '%PDF-1.4 minimal test pdf content');
  fs.writeFileSync(docxPath, 'PK\x03\x04 minimal docx content');
  fs.writeFileSync(txtPath, 'This is a plain text file');
});

beforeEach(async () => {
  await prisma.workExperience.deleteMany();
  await prisma.education.deleteMany();
  await prisma.candidate.deleteMany();
});

afterAll(async () => {
  // Clean up fixture files
  if (fs.existsSync(fixturesDir)) {
    fs.rmSync(fixturesDir, { recursive: true });
  }
  // Clean up uploaded files
  if (fs.existsSync(UPLOAD_DIR)) {
    const files = fs.readdirSync(UPLOAD_DIR);
    for (const file of files) {
      fs.unlinkSync(path.join(UPLOAD_DIR, file));
    }
  }
  await prisma.workExperience.deleteMany();
  await prisma.education.deleteMany();
  await prisma.candidate.deleteMany();
  await prisma.$disconnect();
});

describe('POST /api/candidates/:id/cv', () => {
  it('uploads a PDF file and returns 200 with updated candidate', async () => {
    const createRes = await request(app)
      .post('/api/candidates')
      .send(validCandidate);
    const candidateId = createRes.body.id;

    const response = await request(app)
      .post(`/api/candidates/${candidateId}/cv`)
      .attach('file', pdfPath);

    expect(response.status).toBe(200);
    expect(response.body.id).toBe(candidateId);
    expect(response.body.cvFilePath).toMatch(/^uploads\/cvs\/\d+_\d+_test\.pdf$/);
  });

  it('uploads a DOCX file and returns 200 with updated candidate', async () => {
    const createRes = await request(app)
      .post('/api/candidates')
      .send({ ...validCandidate, email: 'ana2@example.com' });
    const candidateId = createRes.body.id;

    const response = await request(app)
      .post(`/api/candidates/${candidateId}/cv`)
      .attach('file', docxPath);

    expect(response.status).toBe(200);
    expect(response.body.cvFilePath).toMatch(/^uploads\/cvs\/\d+_\d+_test\.docx$/);
  });

  it('returns 400 for invalid file format (.txt)', async () => {
    const createRes = await request(app)
      .post('/api/candidates')
      .send({ ...validCandidate, email: 'ana3@example.com' });
    const candidateId = createRes.body.id;

    const response = await request(app)
      .post(`/api/candidates/${candidateId}/cv`)
      .attach('file', txtPath);

    expect(response.status).toBe(400);
    expect(response.body.error).toBe(
      'Formato de archivo no permitido. Solo se aceptan PDF y DOCX.',
    );
  });

  it('returns 404 when candidate does not exist', async () => {
    const response = await request(app)
      .post('/api/candidates/99999/cv')
      .attach('file', pdfPath);

    expect(response.status).toBe(404);
    expect(response.body.error).toBe('Candidate not found');
  });

  it('returns 400 when no file is provided', async () => {
    const createRes = await request(app)
      .post('/api/candidates')
      .send({ ...validCandidate, email: 'ana4@example.com' });
    const candidateId = createRes.body.id;

    const response = await request(app)
      .post(`/api/candidates/${candidateId}/cv`);

    expect(response.status).toBe(400);
    expect(response.body.error).toBe('No file uploaded');
  });
});
