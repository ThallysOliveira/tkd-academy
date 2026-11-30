const assert = require('node:assert/strict');
const { test } = require('node:test');
const { AcademiesService } = require('../dist/academies/academies.service');

const principal = { issuer: 'https://id.example/realms/tkd', subject: 'test-instructor' };
const allowed = { academy: { id: 'academy-a', name: 'Academia A' }, role: 'INSTRUCTOR' };

test('lists academies through memberships scoped to issuer and subject', async () => {
  const service = new AcademiesService({
    membership: {
      findMany: async ({ where }) => {
        assert.deepEqual(where, { identity: principal });
        return [allowed];
      },
    },
  });

  assert.deepEqual(await service.list(principal), [allowed]);
});

test('looks up the requested academy and authenticated identity together', async () => {
  const service = new AcademiesService({
    membership: {
      findFirst: async ({ where }) => {
        assert.deepEqual(where.identity, principal);
        return where.academyId === allowed.academy.id ? allowed : null;
      },
    },
  });

  assert.deepEqual(await service.get(principal, 'academy-a'), allowed);
  await assert.rejects(service.get(principal, 'academy-b'), { status: 404 });
});
