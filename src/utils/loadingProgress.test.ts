import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clampPercentage,
  computeRealLoadProgress,
  formatProgressCounter,
  resolveLoaderStage,
  shouldSkipLoader,
} from './loadingProgress';

test('clampPercentage bounds values to 0..100 integer range', () => {
  assert.equal(clampPercentage(-12), 0);
  assert.equal(clampPercentage(42.6), 43);
  assert.equal(clampPercentage(135), 100);
  assert.equal(clampPercentage(Number.NaN), 0);
});

test('formatProgressCounter formats zero-padded 3-digit strings', () => {
  assert.equal(formatProgressCounter(0), '000%');
  assert.equal(formatProgressCounter(7), '007%');
  assert.equal(formatProgressCounter(64), '064%');
  assert.equal(formatProgressCounter(100), '100%');
});

test('computeRealLoadProgress combines DOM, fonts, and tracked images', () => {
  assert.equal(
    computeRealLoadProgress({
      domReadyState: 'loading',
      fontsReady: false,
      imagesLoaded: 0,
      totalImages: 4,
    }),
    8,
  );

  assert.equal(
    computeRealLoadProgress({
      domReadyState: 'interactive',
      fontsReady: true,
      imagesLoaded: 2,
      totalImages: 4,
    }),
    70,
  );

  assert.equal(
    computeRealLoadProgress({
      domReadyState: 'complete',
      fontsReady: true,
      imagesLoaded: 4,
      totalImages: 4,
    }),
    100,
  );

  assert.equal(
    computeRealLoadProgress({
      domReadyState: 'complete',
      fontsReady: true,
      imagesLoaded: 0,
      totalImages: 0,
    }),
    100,
  );
});

test('resolveLoaderStage progresses smoothly through cinematic stages', () => {
  assert.equal(resolveLoaderStage(60, 10), 'blackout');
  assert.equal(resolveLoaderStage(320, 45), 'typography');
  assert.equal(resolveLoaderStage(1100, 100), 'typography');
  assert.equal(resolveLoaderStage(1400, 92), 'typography');
  assert.equal(resolveLoaderStage(1400, 100), 'flash');
});

test('shouldSkipLoader honors reduced motion and query overrides', () => {
  assert.equal(shouldSkipLoader('', false), false);
  assert.equal(shouldSkipLoader('', true), true);
  assert.equal(shouldSkipLoader('?skipLoader=1', false), true);
  assert.equal(shouldSkipLoader('?autostart=1', false), true);
});
