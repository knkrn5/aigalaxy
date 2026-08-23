import { getDeviceFingerprint } from "./deviceFinterprintGenerator";

export let deviceFp = null as string | null;
let isSettingDeviceFp = false;

export async function setDeviceFp() {
  if (deviceFp || isSettingDeviceFp) return;
  isSettingDeviceFp = true;
  deviceFp = await getDeviceFingerprint();
  isSettingDeviceFp = false;
}
await setDeviceFp();

export async function getDeviceFp() {
  if (!deviceFp) {
    await setDeviceFp();
  }
  return deviceFp;
}
