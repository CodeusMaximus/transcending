// Patient app intentionally does not persist or intercept any requests.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", event => event.waitUntil(self.clients.claim()));
// No fetch handler, Cache Storage, background sync, or patient-data storage.
