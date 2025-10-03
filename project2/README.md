# Project 2 — Modbus TCP Server + Separate Reader and Writer Clients

## Overview
- **Server**: Modbus TCP server using `jsmodbus`, exposes holding registers.
- **Client 1 (Reader)**: Continuously prompts to read holding registers.
- **Client 2 (Writer)**: Continuously prompts to write single holding registers.

## Key Files
- `server.js`: Starts a Modbus TCP server on port `1502`. Allocates `Buffer.alloc(100 * 2)` for holding registers (100 registers, 2 bytes each).
- `client1.js`: Reader client. Prompts for `address` and `quantity`, calls `readHoldingRegisters`.
- `client2.js`: Writer client. Prompts for `address` and `value`, calls `writeSingleRegister`.
- `package.json`: Dependencies (`jsmodbus`, `net`, `prompt-sync`).

## How It Works
- The server logs connections and read/write requests per client socket.
- Clients connect to `127.0.0.1:1502`.
- Reader prints `valuesAsArray` from the read response.
- Writer prints the write response body after each write.

## Run Instructions
1. Install dependencies (first time only):
   ```bash
   npm install
   ```
2. Start the server (Terminal 1):
   ```bash
   node server.js
   ```
3. Start the reader client (Terminal 2):
   ```bash
   node client1.js
   ```
4. Start the writer client (Terminal 3):
   ```bash
   node client2.js
   ```

## Usage Notes
- **Addresses** are zero-based holding register indices.
- **Quantity** is the number of 16-bit registers to read.
- If a read or write fails, the client prints the error message.
