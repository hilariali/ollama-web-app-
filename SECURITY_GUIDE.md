# Security Guide for Ollama Web App Host

This guide outlines the security considerations, configuration changes, and operational procedures for hosting the Ollama Web App on your local network.

## ⚠️ Important Warning
**This application is designed for Local Area Network (LAN) use only.** 
**NEVER** forward ports 3000 or 3001 on your internet router. Exposing this application to the public internet without proper authentication (VPN, Reverse Proxy with Auth) is dangerous.

---

## 1. Pre-Launch Configuration (Server Side)

Before you run `./start.sh` to let others connect, consider these settings.

### A. Restrict Access (CORS)
By default, the server allows connections from *anywhere* (`Access-Control-Allow-Origin: *`). To improve security, you can restrict this to only allow requests from your own frontend or specific trusted IPs.

**To restrict access:**
1. Open `server/src/middleware/cors.ts`.
2. Change `res.header('Access-Control-Allow-Origin', '*');` to your specific needs.

*Example (Allow only your frontend):*
```typescript
// If your frontend is served from the same machine or a specific IP
const allowedOrigins = ['http://localhost:3000', 'http://192.168.140.164:3000'];
const origin = req.headers.origin;
if (origin && allowedOrigins.includes(origin)) {
    res.header('Access-Control-Allow-Origin', origin);
}
```

### B. macOS Firewall
When you start the app, macOS might ask "Do you want the application 'node' to accept incoming network connections?".
*   **Allow**: This is required for other users to connect.
*   **Check Settings**: Go to **System Settings > Network > Firewall**. Ensure that "Stealth Mode" is enabled if you want to be less visible to ping requests, but ensure `node` is in the allowed list.

### C. Network Isolation
If possible, host this on a **Guest Wi-Fi network**. This isolates the traffic from your personal devices (NAS, Printers, Smart Home devices) in case a malicious user is on the network.

---

## 2. During Operation

While the server is running, you are the administrator.

### A. Monitoring Logs
You should monitor who is using the server. The `start.sh` script outputs logs to `/tmp/`.

**To watch live traffic:**
```bash
# Open a new terminal window
tail -f /tmp/ollama-server.log
```
Look for:
*   Unusual error messages.
*   Requests from IP addresses you don't recognize (if logged).

### B. System Performance
Running LLMs is resource-intensive.
*   If your Mac becomes slow, the "Server" (your Mac) is overloaded.
*   You can stop the server anytime to regain control.

---

## 3. Shutting Down (Security Procedure)

When the class or session is over, you must ensure the service is fully stopped so no one can access it anymore.

### A. Stop the Services
Use the provided stop script. This kills the Node.js processes listening on ports 3000 and 3001.
```bash
cd ~/Documents/CWCC-class-Local/ollama-web-app
./stop.sh
```

### B. Verify Shutdown
Run this command to confirm no ports are open:
```bash
lsof -i :3000 -i :3001
```
*   **Result**: It should return **nothing**.
*   If it returns a process, run `kill -9 <PID>` (where <PID> is the number in the second column).

### C. Ollama Cleanup
The `ollama` background service might still be running (it usually runs independently).
*   This is generally fine as it only listens on `localhost:11434` by default (not accessible to the network).
*   To stop it completely to save RAM: Look for the Ollama icon in your menu bar and click "Quit Ollama".

---

## 4. Summary Checklist

| Phase | Action |
|-------|--------|
| **Setup** | ✅ Connect to Guest Wi-Fi (Recommended) |
| | ✅ Check `server/src/middleware/cors.ts` if you need strict access control |
| **Launch** | ✅ Run `./start.sh` |
| | ✅ Allow `node` in Firewall popup |
| **Running** | 👁️ Monitor logs: `tail -f /tmp/ollama-server.log` |
| **End** | 🛑 Run `./stop.sh` |
| | 🔒 Verify ports are closed: `lsof -i :3000` |
