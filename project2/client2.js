// client2-writer.js

const net = require("net");
const modbus = require("jsmodbus");
const prompt = require("prompt-sync")();

const options = {
    host: "127.0.0.1",
    port: 1502,
};

const socket = new net.Socket();
const client = new modbus.client.TCP(socket);

socket.on("connect", async () => {
    console.log("Connected to Modbus Server (Writer)");

    while (true) {
        let addr = parseInt(prompt("Enter Register address to write:"));
        let val = parseInt(prompt("Enter value to write:"));

        try {
            let resp = await client.writeSingleRegister(addr, val);
            console.log("Write Response:", resp.response.body);
        } catch (err) {
            console.log("Write failed:", err?.message || err);
        }
    }
});

socket.on("error", (err) => {
    console.log("Connection Error (Writer):", err);
});

socket.connect(options);
