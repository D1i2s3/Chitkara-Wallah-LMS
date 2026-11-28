/**
 * Automated Enrollment & Coupon Test Suite
 * Authored by Nishi Dhiman (Roll: 2410991293)
 */

import { applyCoupon, ACTIVE_COUPONS } from '../src/services/coupon.service.js';

console.log('--- Running Enrollment & Discount Tests (Nishi Dhiman) ---');

// Test 1: Active coupons are defined
const couponKeys = Object.keys(ACTIVE_COUPONS);
if (couponKeys.length >= 3) {
  console.log('✓ TC-ENROLL-01: Coupons configuration initialized with', couponKeys.length, 'promotional codes');
} else {
  console.error('✗ TC-ENROLL-01 Failed: expected >= 3 coupons');
  process.exit(1);
}

// Test 2: Apply CHITKARA10 coupon
const res1 = applyCoupon('CHITKARA10', 4999);
if (res1.valid && res1.discountAmount === 499.9 && res1.finalPrice < 4999) {
  console.log('✓ TC-ENROLL-02: CHITKARA10 calculates 10% discount correctly');
} else {
  console.error('✗ TC-ENROLL-02 Failed:', res1);
  process.exit(1);
}

// Test 3: Invalid coupon handling
const res2 = applyCoupon('FAKECODE99', 4999);
if (!res2.valid && res2.finalPrice === 4999) {
  console.log('✓ TC-ENROLL-03: Invalid coupon code gracefully rejected');
} else {
  console.error('✗ TC-ENROLL-03 Failed:', res2);
  process.exit(1);
}

console.log('All Enrollment & Coupon unit tests PASSED successfully!\n');
