/**
 * Video Streaming & HMAC Token Verification Tests
 * Authored by Mehak (Roll: 2410991264)
 */

import { MediaSignerService } from '../src/services/signer.service.js';
import { ProgressService } from '../src/services/progress.service.js';

console.log('--- Running Video Streaming & Progress Tests (Mehak) ---');

// Test 1: Signed stream URL generation
const fakeLessonId = '65fa1234567890abcdef1111';
const fakeUserId = '65fa1234567890abcdef2222';
const signed = MediaSignerService.generateSignedStreamUrl(fakeLessonId, fakeUserId, 300);

if (signed.token && signed.expiresAt && signed.streamUrl.includes('token=')) {
  console.log('✓ TC-STREAM-01: Signed URL generated with HMAC-SHA256 token and expiry parameter');
} else {
  console.error('✗ TC-STREAM-01 Failed:', signed);
  process.exit(1);
}

// Test 2: Token verification succeeds with valid token
const verification = MediaSignerService.verifyStreamToken(
  fakeLessonId,
  fakeUserId,
  signed.token,
  signed.expiresAt
);

if (verification.valid) {
  console.log('✓ TC-STREAM-02: Cryptographic token validation passed');
} else {
  console.error('✗ TC-STREAM-02 Failed:', verification);
  process.exit(1);
}

// Test 3: Progress rate calculation helper
const rate = ProgressService.calculateCompletionRate(120, 240);
if (rate === 50) {
  console.log('✓ TC-STREAM-03: Video completion percentage calculated accurately (50%)');
} else {
  console.error('✗ TC-STREAM-03 Failed: expected 50, got', rate);
  process.exit(1);
}

console.log('All Video Streaming & Progress unit tests PASSED successfully!\n');
