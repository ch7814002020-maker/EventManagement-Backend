const test = require('node:test');
const assert = require('node:assert/strict');
const { eventBody, eventId, listQuery } = require('../src/validators/event.validator');
const sample = { title: 'Conference', location: 'Delhi', startDate: '2027-02-15T09:00:00Z', endDate: '2027-02-15T18:00:00Z' };
test('valid event and defaults', () => { const { error, value } = eventBody.validate(sample); assert.equal(error, undefined); assert.equal(value.capacity, null); });
test('rejects reversed dates', () => assert.ok(eventBody.validate({ ...sample, endDate: sample.startDate }).error));
test('rejects client-controlled status', () => assert.ok(eventBody.validate({ ...sample, status: 'published' }).error));
test('rejects missing body', () => assert.ok(eventBody.validate(undefined).error));
test('rejects invalid ids and pagination', () => { assert.ok(eventId.validate({ id: 'bad' }).error); assert.ok(listQuery.validate({ limit: 101 }).error); });
