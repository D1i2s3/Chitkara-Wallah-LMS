/**
 * Coupon & Discount Validation Service
 * Authored by Nishi Dhiman (Roll: 2410991293)
 */

export interface CouponDiscount {
  code: string;
  discountPercent: number;
  maxDiscount: number;
  description: string;
}

export const ACTIVE_COUPONS: Record<string, CouponDiscount> = {
  CHITKARA10: {
    code: 'CHITKARA10',
    discountPercent: 10,
    maxDiscount: 500,
    description: '10% discount for Chitkara University students'
  },
  EARLYBIRD: {
    code: 'EARLYBIRD',
    discountPercent: 15,
    maxDiscount: 1000,
    description: '15% early bird registration discount'
  },
  WALLAH20: {
    code: 'WALLAH20',
    discountPercent: 20,
    maxDiscount: 1500,
    description: '20% special batch discount'
  }
};

export const applyCoupon = (
  code: string,
  originalPrice: number
): { valid: boolean; finalPrice: number; discountAmount: number; message: string } => {
  const normalized = code.trim().toUpperCase();
  const coupon = ACTIVE_COUPONS[normalized];

  if (!coupon) {
    return {
      valid: false,
      finalPrice: originalPrice,
      discountAmount: 0,
      message: 'Invalid or expired coupon code'
    };
  }

  const rawDiscount = (originalPrice * coupon.discountPercent) / 100;
  const discountAmount = Math.min(rawDiscount, coupon.maxDiscount);
  const finalPrice = Math.max(0, originalPrice - discountAmount);

  return {
    valid: true,
    finalPrice,
    discountAmount,
    message: `${coupon.description} applied successfully!`
  };
};
