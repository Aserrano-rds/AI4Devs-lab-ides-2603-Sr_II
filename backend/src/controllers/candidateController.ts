import { Request, Response } from 'express';
import fs from 'fs';
import { validateCandidate } from '../validators/candidateValidator';
import { createCandidate, findCandidateById, updateCandidateCvPath } from '../services/candidateService';
import { Prisma } from '@prisma/client';

export async function addCandidate(req: Request, res: Response) {
  try {
    const errors = validateCandidate(req.body);
    if (errors.length > 0) {
      return res.status(400).json({ error: 'Validation failed', details: errors });
    }

    const candidate = await createCandidate(req.body);
    return res.status(201).json(candidate);
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002') {
      return res.status(409).json({ error: 'A candidate with this email already exists' });
    }
    console.error('Error creating candidate:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
}

export async function uploadCv(req: Request, res: Response) {
  try {
    const candidateId = parseInt(req.params.id, 10);

    if (isNaN(candidateId)) {
      if (req.file) fs.unlinkSync(req.file.path);
      return res.status(400).json({ error: 'Invalid candidate ID' });
    }

    const candidate = await findCandidateById(candidateId);
    if (!candidate) {
      if (req.file) fs.unlinkSync(req.file.path);
      return res.status(404).json({ error: 'Candidate not found' });
    }

    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const cvFilePath = `uploads/cvs/${req.file.filename}`;
    const updated = await updateCandidateCvPath(candidateId, cvFilePath);
    return res.status(200).json(updated);
  } catch (error) {
    if (req.file) {
      try { fs.unlinkSync(req.file.path); } catch { /* ignore cleanup error */ }
    }
    console.error('Error uploading CV:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
}
