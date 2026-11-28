// Media stream token signing & security service
// Authored by Mehak (Roll: 2410991264) & Dishant Soni (Roll: 2410990222)
import crypto from 'crypto';

interface SignedUrlResult {
  streamUrl: string;
  expiresAt: number;
  token: string;
}

export class MediaSignerService {
  private static secret = process.env.STREAM_SECRET || 'chitkara_wallah_media_stream_signing_key_998877';
  private static defaultTtlSeconds = parseInt(process.env.STREAM_EXPIRES_SEC || '300', 10); // 5 minutes

  /**
   * Calculates remaining valid streaming seconds before token expiration.
   */
  public static getRemainingSeconds(expiresAt: number): number {
    const now = Math.floor(Date.now() / 1000);
    return Math.max(0, expiresAt - now);
  }

  /**
   * Generates a tamper-proof cryptographic signed stream URL with 5-minute expiry
   * Ensures paid videos cannot be scraped or shared across un-enrolled users.
   */
  public static generateSignedStreamUrl(
    lessonId: string,
    userId: string,
    ttlSeconds = this.defaultTtlSeconds
  ): SignedUrlResult {
    const expiresAt = Math.floor(Date.now() / 1000) + ttlSeconds;
    const payload = `${lessonId}:${userId}:${expiresAt}`;
    
    // HMAC-SHA256 signature
    const hmac = crypto.createHmac('sha256', this.secret);
    hmac.update(payload);
    const token = hmac.digest('hex');

    const streamUrl = `/api/lessons/${lessonId}/stream?token=${token}&expires=${expiresAt}&uid=${userId}`;

    return {
      streamUrl,
      expiresAt,
      token
    };
  }

  /**
   * Verifies the cryptographic signature and checks that the URL has not expired.
   */
  public static verifyStreamToken(
    lessonId: string,
    userId: string,
    token: string,
    expiresAt: number
  ): { valid: boolean; reason?: string } {
    const now = Math.floor(Date.now() / 1000);
    if (now > expiresAt) {
      return { valid: false, reason: 'Signed media URL has expired. Please request a fresh stream token.' };
    }

    const payload = `${lessonId}:${userId}:${expiresAt}`;
    const hmac = crypto.createHmac('sha256', this.secret);
    hmac.update(payload);
    const expectedToken = hmac.digest('hex');

    if (!crypto.timingSafeEqual(Buffer.from(token), Buffer.from(expectedToken))) {
      return { valid: false, reason: 'Invalid media signature. Tampering detected.' };
    }

    return { valid: true };
  }
}
