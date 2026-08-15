let deviceId: string | null = null;

export function setDeviceId(id: string) {
  deviceId = id;
}

export function getDeviceId() {
  return deviceId;
}