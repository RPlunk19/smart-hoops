# Connected Training v0.2.2

No service account, payment, server, STUN, TURN or third-party script is required. This is a direct encrypted WebRTC data channel. Both devices need the hosted HTTPS app and a local network that allows peer-to-peer traffic. Some guest/public Wi-Fi networks isolate clients. Browser ICE/mDNS restrictions may also prevent pairing. There is no relay fallback; use manual tracking in that case.

1. On athlete device, begin any workout and open Connected training.
2. Generate athlete code and copy it to the controller device (AirDrop a note, or use your preferred messaging method).
3. On the other device open Smart Hoops, choose Controller, paste athlete code and Generate response.
4. Copy the response back to athlete device, paste it and Accept response.
5. Wait for Connected. The controller's MAKE/MISS/Undo actions update the athlete's saved session. Do not press a second result until acknowledged.
6. If connection drops, stop recording results until reconnected or choose Disconnect and continue manually. Re-pairing reads the existing host state; never replay a potentially acknowledged shot.
7. Finish and save on athlete device. Video stays on athlete device; only workout summary and commands travel between devices. Shot log timestamps reflect input receipt, not ball release.

Treat pairing codes as private and share only with a trusted person. Codes may contain local network connection information. No cloud storage or video transfer.

## Physical-device acceptance checks
- Pair iPhone and iPad on same Wi-Fi using Safari; verify connection and no paid account.
- Record five attempts and verify next location and matching totals. Undo across drill boundary.
- Start camera recording and verify simultaneous remote controls work.
- Disconnect network mid-workout; verify controls disable and no replay/duplicate attempts. Re-pair and confirm counts.
- Finish on athlete device; verify history and controller session-ended state.
- Test on a guest network and confirm manual fallback if peer traffic is blocked.
