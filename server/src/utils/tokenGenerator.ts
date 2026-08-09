import crypto from "node:crypto";

const STEP = 60; // seconds per rotation

function generateToken(userSecret: string, timeOffset = 0) {
  const counter = Math.floor(Date.now() / 1000 / STEP) + timeOffset;
  const hmac = crypto.createHmac('sha256', userSecret);
  hmac.update(String(counter));
  return hmac.digest('hex').slice(0, 12); // truncate for a shorter token
}

function verifyToken(userSecret: string, token: string) {
  // allow ±1 step to handle clock drift / requests near the boundary
  for (const offset of [0, -1, 1]) {
    if (generateToken(userSecret, offset) === token) return true;
  }
  return false;
}