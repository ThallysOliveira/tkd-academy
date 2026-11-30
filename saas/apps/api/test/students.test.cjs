const assert = require('node:assert/strict');
const { test } = require('node:test');
const { StudentsService } = require('../dist/students/students.service');

const principal = { issuer: 'https://id.example/realms/tkd', subject: 'instructor-a' };

function fixture() {
  const operations = [];
  const db = {
    membership: {
      findFirst: async ({ where }) => {
        assert.deepEqual(where.identity, principal);
        assert.deepEqual(where.role.in, ['OWNER', 'INSTRUCTOR']);
        return where.academyId === 'academy-a' ? { role: 'INSTRUCTOR' } : null;
      },
    },
    student: {
      findMany: async query => { operations.push(query); return []; },
      create: async ({ data }) => { operations.push(data); return data; },
    },
  };
  return { operations, service: new StudentsService({ $transaction: callback => callback(db) }) };
}

test('scopes student listing and creation to the authorized academy', async () => {
  const { service, operations } = fixture();
  await service.list(principal, 'academy-a', 50);
  await service.create(principal, 'academy-a', { name: '  Ana  ' });
  assert.deepEqual(operations, [
    { where: { academyId: 'academy-a' }, orderBy: [{ name: 'asc' }, { id: 'asc' }], skip: 50, take: 50 },
    { academyId: 'academy-a', name: 'Ana' },
  ]);
});

test('denies both operations before touching student records without an authorized membership', async () => {
  const { service, operations } = fixture();
  await assert.rejects(service.list(principal, 'academy-b', 0), { status: 404 });
  await assert.rejects(service.create(principal, 'academy-b', { name: 'Ana' }), { status: 404 });
  assert.deepEqual(operations, []);
});

test('rejects invalid names, offsets and tenant overrides', () => {
  const { service, operations } = fixture();
  for (const input of [{ name: ' ' }, { name: 'a'.repeat(121) }, { name: 'Ana', academyId: 'academy-b' }, { name: 'A\u0000na' }]) {
    assert.throws(() => service.create(principal, 'academy-a', input), { status: 400 });
  }
  assert.throws(() => service.list(principal, 'academy-a', -1), { status: 400 });
  assert.deepEqual(operations, []);
});
