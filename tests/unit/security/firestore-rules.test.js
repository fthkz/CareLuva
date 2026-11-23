/**
 * Static regression tests for Firestore security rules.
 */

import { describe, expect, it } from 'vitest';
import { readFileSync } from 'fs';
import { dirname, join, resolve } from 'path';
import { fileURLToPath } from 'url';

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '../../..');
const rules = readFileSync(join(repoRoot, 'firestore.rules'), 'utf8');

function extractMatchBlock(source, matchPath) {
  const marker = `match /${matchPath}/`;
  const matchIndex = source.indexOf(marker);

  expect(matchIndex, `${marker} should exist`).toBeGreaterThanOrEqual(0);

  const lineEnd = source.indexOf('\n', matchIndex);
  const blockStart = source.lastIndexOf('{', lineEnd);

  expect(blockStart, `${marker} block start should exist`).toBeGreaterThan(matchIndex);

  let depth = 0;

  for (let index = blockStart; index < source.length; index += 1) {
    if (source[index] === '{') {
      depth += 1;
    } else if (source[index] === '}') {
      depth -= 1;

      if (depth === 0) {
        return source.slice(blockStart + 1, index);
      }
    }
  }

  throw new Error(`Could not find end of ${marker} block`);
}

function extractAllowRule(block, operation) {
  const ruleStart = block.indexOf(`allow ${operation}:`);

  expect(ruleStart, `allow ${operation} rule should exist`).toBeGreaterThanOrEqual(0);

  const ruleEnd = block.indexOf(';', ruleStart);

  expect(ruleEnd, `allow ${operation} rule should end with a semicolon`).toBeGreaterThan(ruleStart);

  return block.slice(ruleStart, ruleEnd + 1);
}

describe('Firestore security rules', () => {
  it('does not allow anonymous appointment reads, updates, or deletes by clinic or patient email', () => {
    const appointmentsBlock = extractMatchBlock(rules, 'appointments');

    for (const operation of ['read', 'update', 'delete']) {
      const allowRule = extractAllowRule(appointmentsBlock, operation);

      expect(allowRule).not.toContain('!isAuthenticated()');
      expect(allowRule).not.toContain('resource.data.patientEmail');
      expect(allowRule).not.toContain('!isAuthenticated() && resource.data.clinicId != null');
      expect(allowRule).not.toContain('!isAuthenticated() && resource.data.patientEmail != null');
    }
  });

  it('requires authenticated ownership for provider registration profile updates', () => {
    const providerRegistrationsBlock = extractMatchBlock(rules, 'providerRegistrations');
    const updateRule = extractAllowRule(providerRegistrationsBlock, 'update');

    expect(updateRule).toContain('isAuthenticated()');
    expect(updateRule).toContain('resource.data.email == request.auth.token.email');
    expect(updateRule).toContain('resource.data.createdBy == request.auth.uid');
    expect(updateRule).toContain('registrationId == request.auth.uid');
    expect(updateRule).toContain('resource.data.firebaseAuthUid == request.auth.uid');
    expect(updateRule).toContain('request.resource.data.email == resource.data.email');
    expect(updateRule).toContain(
      "!request.resource.data.diff(resource.data).affectedKeys().hasAny(['status', 'createdBy', 'submittedAt'])"
    );
  });

  it('preserves the unauthenticated provider registration password reset allowlist', () => {
    const providerRegistrationsBlock = extractMatchBlock(rules, 'providerRegistrations');
    const updateRule = extractAllowRule(providerRegistrationsBlock, 'update');

    expect(updateRule).toContain('!isAuthenticated()');
    expect(updateRule).toContain(
      "request.resource.data.diff(resource.data).affectedKeys().hasOnly(['password', 'passwordResetToken', 'passwordResetExpiry', 'updatedAt'])"
    );
  });
});
