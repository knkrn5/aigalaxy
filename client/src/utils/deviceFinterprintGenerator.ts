import FingerprintJS from "@fingerprintjs/fingerprintjs";
import { v4 as uuidv4 } from "uuid";

export async function getDeviceFingerprint() {

  let deviceId = localStorage.getItem("deviceId");
  if (!deviceId) {
    deviceId = uuidv4();
    localStorage.setItem("deviceId", deviceId);
  }
  console.log("call device identifier", deviceId);

  const fp = await FingerprintJS.load();
  const result = await fp.get();

  const components = {
    ...result.components,

    deviceId: {
      value: deviceId,
      duration: 0,
    },
  };

  const combinedFingerprint = FingerprintJS.hashComponents(components);

  return combinedFingerprint;
}
