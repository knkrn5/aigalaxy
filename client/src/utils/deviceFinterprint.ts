import FingerprintJS from "@fingerprintjs/fingerprintjs";
import { getCookie } from "../utils/cookieParser";

export async function getDeviceFingerprint() {
  // 1. Get the deviceId from the non-HttpOnly cookie
  const deviceId = getCookie("deviceId");
  console.log("call device identifier", deviceId)

  if (!deviceId) {
    return null;
  }

  // 2. Generate FingerprintJS fingerprint
  const fp = await FingerprintJS.load();
  const result = await fp.get();

  // 3. Add your deviceId to the FingerprintJS components
  const components = {
    ...result.components,

    deviceId: {
      value: deviceId,
      duration: 0,
    },
  };

  // 4. Generate combined hash
  const combinedFingerprint = FingerprintJS.hashComponents(components);

  return combinedFingerprint;
}
