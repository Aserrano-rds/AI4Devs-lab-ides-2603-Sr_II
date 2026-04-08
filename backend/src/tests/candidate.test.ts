import request from 'supertest';
import { app } from '../index';
import prisma from '../index';

const validCandidate = {
  firstName: 'María',
  lastName: 'García',
  email: 'maria.garcia@example.com',
  phone: '+34 612 345 678',
  address: 'Calle Mayor 10, Madrid',
  education: [
    {
      institution: 'Universidad Complutense',
      degree: 'Grado',
      fieldOfStudy: 'Ingeniería Informática',
      startDate: '2015-09-01',
      endDate: '2019-06-30',
    },
  ],
  workExperience: [
    {
      company: 'Tech Corp',
      position: 'Desarrolladora Frontend',
      description: 'Desarrollo de aplicaciones React',
      startDate: '2019-07-01',
      endDate: null,
    },
  ],
};

beforeEach(async () => {
  await prisma.workExperience.deleteMany();
  await prisma.education.deleteMany();
  await prisma.candidate.deleteMany();
});

afterAll(async () => {
  await prisma.workExperience.deleteMany();
  await prisma.education.deleteMany();
  await prisma.candidate.deleteMany();
  await prisma.$disconnect();
});

describe('POST /api/candidates', () => {
  it('creates a candidate with all fields and returns 201', async () => {
    const response = await request(app)
      .post('/api/candidates')
      .send(validCandidate);

    expect(response.status).toBe(201);
    expect(response.body).toHaveProperty('id');
    expect(response.body.firstName).toBe('María');
    expect(response.body.lastName).toBe('García');
    expect(response.body.email).toBe('maria.garcia@example.com');
    expect(response.body.education).toHaveLength(1);
    expect(response.body.education[0].institution).toBe('Universidad Complutense');
    expect(response.body.workExperience).toHaveLength(1);
    expect(response.body.workExperience[0].company).toBe('Tech Corp');
    expect(response.body).toHaveProperty('createdAt');
    expect(response.body).toHaveProperty('updatedAt');
  });

  it('creates a candidate with only required fields and returns 201', async () => {
    const response = await request(app)
      .post('/api/candidates')
      .send({ firstName: 'Juan', lastName: 'López', email: 'juan@example.com' });

    expect(response.status).toBe(201);
    expect(response.body.firstName).toBe('Juan');
    expect(response.body.education).toHaveLength(0);
    expect(response.body.workExperience).toHaveLength(0);
  });

  it('returns 400 when firstName is missing', async () => {
    const response = await request(app)
      .post('/api/candidates')
      .send({ ...validCandidate, firstName: '' });

    expect(response.status).toBe(400);
    expect(response.body.error).toBe('Validation failed');
    expect(response.body.details).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ field: 'firstName' }),
      ]),
    );
  });

  it('returns 400 when lastName is missing', async () => {
    const response = await request(app)
      .post('/api/candidates')
      .send({ ...validCandidate, lastName: '' });

    expect(response.status).toBe(400);
    expect(response.body.details).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ field: 'lastName' }),
      ]),
    );
  });

  it('returns 400 when email is missing', async () => {
    const response = await request(app)
      .post('/api/candidates')
      .send({ ...validCandidate, email: '' });

    expect(response.status).toBe(400);
    expect(response.body.details).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ field: 'email' }),
      ]),
    );
  });

  it('returns 400 for invalid email format', async () => {
    const response = await request(app)
      .post('/api/candidates')
      .send({ ...validCandidate, email: 'not-an-email' });

    expect(response.status).toBe(400);
    expect(response.body.details).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ field: 'email' }),
      ]),
    );
  });

  it('returns 400 for invalid phone format', async () => {
    const response = await request(app)
      .post('/api/candidates')
      .send({ ...validCandidate, phone: 'abc' });

    expect(response.status).toBe(400);
    expect(response.body.details).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ field: 'phone' }),
      ]),
    );
  });

  it('returns 400 when education element is missing required fields', async () => {
    const response = await request(app)
      .post('/api/candidates')
      .send({
        ...validCandidate,
        education: [{ fieldOfStudy: 'Informática' }],
      });

    expect(response.status).toBe(400);
    expect(response.body.details).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ field: 'education[0].institution' }),
        expect.objectContaining({ field: 'education[0].degree' }),
        expect.objectContaining({ field: 'education[0].startDate' }),
      ]),
    );
  });

  it('returns 400 when workExperience element is missing required fields', async () => {
    const response = await request(app)
      .post('/api/candidates')
      .send({
        ...validCandidate,
        workExperience: [{ description: 'Some work' }],
      });

    expect(response.status).toBe(400);
    expect(response.body.details).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ field: 'workExperience[0].company' }),
        expect.objectContaining({ field: 'workExperience[0].position' }),
        expect.objectContaining({ field: 'workExperience[0].startDate' }),
      ]),
    );
  });

  it('returns 409 for duplicate email', async () => {
    await request(app).post('/api/candidates').send(validCandidate);

    const response = await request(app)
      .post('/api/candidates')
      .send(validCandidate);

    expect(response.status).toBe(409);
    expect(response.body.error).toBe('A candidate with this email already exists');
  });
});
