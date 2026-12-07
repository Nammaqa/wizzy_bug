const test = require('node:test');
const assert = require('node:assert/strict');
const { isValidProfileEmailAddress } = require('../dist/utils/email.js');

test('accepts Gmail and configured company-domain profile email addresses', () => {
  assert.equal(isValidProfileEmailAddress('amith@gmail.com'), true);
  assert.equal(isValidProfileEmailAddress('amith@wizzybox.in'), true);
  assert.equal(isValidProfileEmailAddress('amith@wizzybox.com'), true);
});

test('rejects addresses outside the configured profile email domains', () => {
  assert.equal(isValidProfileEmailAddress('amith@gmail.com'), true);
  assert.equal(isValidProfileEmailAddress('amith@mai.cm'), false);
  assert.equal(isValidProfileEmailAddress('amith@gmil.com'), false);
  assert.equal(isValidProfileEmailAddress('amith@another-company.com'), false);
});
