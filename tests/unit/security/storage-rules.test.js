/**
 * Static regression tests for Firebase Storage security rules.
 */

import { describe, expect, it } from 'vitest';
import { readFileSync } from 'fs';
import { dirname, join, resolve } from 'path';
import { fileURLToPath } from 'url';

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '../../..');
const rules = readFileSync(join(repoRoot, 'storage.rules'), 'utf8');

function extractMatchBlock(source, matchPath) {
  const marker = `match /${matchPath}`;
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

describe('Firebase Storage security rules', () => {
  it('requires provider ownership for public clinic and professional photo writes', () => {
    for (const matchPath of [
      'clinic-photos/{providerId}/{allPaths=**}',
      'professional-photos/{providerId}/{allPaths=**}'
    ]) {
      const block = extractMatchBlock(rules, matchPath);
      const createRule = extractAllowRule(block, 'create, update');
      const deleteRule = extractAllowRule(block, 'delete');

      expect(createRule).toContain('isProviderOwner(providerId)');
      expect(createRule).toContain('isImageUpload()');
      expect(deleteRule).toContain('isProviderOwner(providerId)');
      expect(block).not.toContain('allow write: if true');
    }
  });

  it('limits provider document access to the owner or admins', () => {
    const providerDocumentsBlock = extractMatchBlock(rules, 'provider-documents/{providerId}/{allPaths=**}');

    expect(extractAllowRule(providerDocumentsBlock, 'read')).toContain('canAccessProviderFiles(providerId)');
    expect(extractAllowRule(providerDocumentsBlock, 'create, update')).toContain('canAccessProviderFiles(providerId)');
    expect(extractAllowRule(providerDocumentsBlock, 'delete')).toContain('canAccessProviderFiles(providerId)');
  });

  it('does not allow any broad anonymous Storage write rule', () => {
    expect(rules).not.toContain('allow write: if true');
    expect(rules).not.toContain('allow read, write: if true');
  });
});
