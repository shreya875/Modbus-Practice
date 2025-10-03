# Project 3 — Modbus TCP Server + Auto Writer/Reader Client

## Overview
- **Server**: Modbus TCP server built with `jsmodbus`.
- **Client**: Automatically writes values 1..100 into registers 0..99, then reads them back and prints the result.

## Key Files
- `server.js`: Starts a Modbus TCP server on port `1502` with a holding register buffer of 200 bytes.
- `client.js`: On connect, loops `i = 0..99` and calls `writeSingleRegister(i, i+1)`, then calls `readHoldingRegisters(0, 100)` and prints the result.
- `package.json`: Declares dependencies (`jsmodbus`, `net`, `prompt-sync`).

## How It Works
- The server allocates `Buffer.alloc(200)` as the holding-register backing buffer (200 bytes ≈ 100 holding registers at 2 bytes each).
- The client connects to `127.0.0.1:1502`.
  - Writes: register `0..99` get values `1..100`.
  - Reads: reads back 100 registers starting from address `0`.
  - Finally closes the socket.

## Run Instructions
1. Install dependencies (first time only):
   ```bash
   npm install
   ```
2. Start the server (Terminal 1):
   ```bash
   node server.js
   ```
3. Run the client (Terminal 2):
   ```bash
   node client.js
   ```

## Expected Output
- Server logs connection and read/write events.
- Client logs lines like `Wrote <val> to register <addr>` while writing, then prints the read response buffer/values.

## Notes
- Addresses are zero-based holding register indices.
- Ensure no other service is using port `1502` before starting the server.
