# Project 1 — Modbus TCP Server + Interactive Client

## Overview
- **Server**: A Modbus TCP server built with `jsmodbus` that exposes holding registers.
- **Client**: An interactive CLI client that can read (`r`) or write (`w`) holding registers on the server.

## Key Files
- `server.js`: Starts a Modbus TCP server on port `1502` with a holding register buffer.
- `client.js`: Connects to the server and interactively performs read/write operations using prompts.
- `package.json`: Declares dependencies (`jsmodbus`, `net`, `prompt-sync`).

## How It Works
- The server allocates a holding register buffer: `Buffer.alloc(100)`.
  - Note: Holding registers are 16-bit (2 bytes). `100` bytes corresponds to `50` registers.
- The client connects to `127.0.0.1:1502` and loops:
  - If you enter `r`: prompts for `address` and `quantity` and calls `readHoldingRegisters(address, quantity)`.
  - If you enter `w`: prompts for `address` and `value` and calls `writeSingleRegister(address, value)`.

## Run Instructions
1. Install dependencies (first time only):
   ```bash
   npm install
   ```
2. Start the server (Terminal 1):
   ```bash
   node server.js
   ```
3. Start the interactive client (Terminal 2):
   ```bash
   node client.js
   ```

## Usage Notes
- **Addresses** are zero-based register indices.
- **Quantity** is the number of 16-bit registers to read.
- Server logs events like connections and read/write operations.

## Example
- Read 3 registers starting at address 0:
  - Enter `r`, then `0`, then `3`.
- Write value `42` to address `10`:
  - Enter `w`, then `10`, then `42`.
