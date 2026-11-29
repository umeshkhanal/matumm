import { describe, expect, it } from 'vitest';
import { slugify, validateContact, validatePost } from './validation';

const valid = {
  full_name: 'Sita Sharma',
  email: 'sita@example.com',
  service: 'AI Solutions',
  subject: 'Automation project',
  message: 'We would like to automate invoice processing.',
  consent: true,
};

describe('validateContact', () => {
  it('accepts a valid enquiry', () => {
    expect(validateContact(valid)).toEqual({});
  });

  it('flags missing and malformed fields', () => {
    const errors = validateContact({ ...valid, email: 'nope', service: '', message: 'hi', consent: false });
    expect(Object.keys(errors).sort()).toEqual(['consent', 'email', 'message', 'service']);
  });

  it('treats subject as optional', () => {
    expect(validateContact({ ...valid, subject: '' }).subject).toBeUndefined();
    expect(validateContact({ ...valid, subject: 'Hi' }).subject).toBeDefined();
  });

  it('validates the optional phone only when present', () => {
    expect(validateContact({ ...valid, phone: '' }).phone).toBeUndefined();
    expect(validateContact({ ...valid, phone: 'call me' }).phone).toBeDefined();
  });
});

describe('validatePost', () => {
  it('requires content before publishing', () => {
    expect(validatePost({ title: 'Hello world', status: 'published', content: '' }).content).toBeDefined();
    expect(validatePost({ title: 'Hello world', status: 'draft', content: '' })).toEqual({});
  });
  it('rejects bad slugs', () => {
    expect(validatePost({ title: 'Hello', slug: 'Bad Slug!' }).slug).toBeDefined();
  });
});

describe('slugify', () => {
  it('creates URL-safe slugs', () => {
    expect(slugify('  What is RAG? A Guide for Businesses ')).toBe('what-is-rag-a-guide-for-businesses');
  });
});
