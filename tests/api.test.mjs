import assert from 'node:assert/strict';
import test from 'node:test';
import {normalizeEndpoint, resolveFileUrl} from '../src/config/api.mjs';

test('normalizes the .NET API base with and without /api', () => {
    assert.equal(normalizeEndpoint(), 'http://127.0.0.1:5088/api');
    assert.equal(normalizeEndpoint('https://api.example///'), 'https://api.example/api');
    assert.equal(normalizeEndpoint('https://api.example/api/'), 'https://api.example/api');
});

test('resolves legacy and new storage URLs without changing signed CDN URLs', () => {
    const base = 'https://api.example/api';
    assert.equal(resolveFileUrl('/api/doc/test.pdf', base), base + '/doc/test.pdf');
    assert.equal(resolveFileUrl('uploads/dosya/test.pdf', base), base + '/uploads/dosya/test.pdf');
    assert.equal(resolveFileUrl('https://cdn.example/test.pdf?sig=1', base), 'https://cdn.example/test.pdf?sig=1');
});
