import crypto from 'crypto';
import { ApiResponse } from '../dtos/apiResponse.js';

type Payload = {
  //   [key: string]: any;
  exp: number;
  sign?: string;
};

class CustomJwt {
  secret: string;

  constructor(secret: string) {
    this.secret = secret;
  }

  sign(payload: object, expiresIn: number): string {
    const expiry = Math.floor(Date.now() / 1000) + expiresIn;
    const tokenPayload: Payload = { ...payload, exp: expiry };
    const sign = crypto.createHmac('sha256', this.secret).update(JSON.stringify(tokenPayload)).digest('hex');
    tokenPayload['sign'] = sign;
    const token = Buffer.from(JSON.stringify(tokenPayload)).toString('base64url');
    return token;
  }

  verify(token: string): ApiResponse {
    try {
      const decoded = Buffer.from(token, 'base64url').toString();
      const payload = JSON.parse(decoded);
      console.log('payload', payload);
      const { sign, ...jsonPayload } = payload;
      const verifysign = crypto.createHmac('sha256', this.secret).update(JSON.stringify(jsonPayload)).digest('hex');

      if (verifysign !== sign) {
        return new ApiResponse(401, false, 'sign verification failed', null);
      }

      if (parseInt(payload.exp, 16) > Math.floor(Date.now() / 1000)) {
        return new ApiResponse(200, true, 'Token is valid', jsonPayload);
      } else {
        return new ApiResponse(401, false, 'Token expired', null);
      }
    } catch (err) {
      return new ApiResponse(401, false, 'Invalid token', null);
    }
  }
}

const jwt = new CustomJwt('karan');

export default jwt;
