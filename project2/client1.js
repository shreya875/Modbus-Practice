// client1-reader.js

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
    console.log("Connected to Modbus Server (Reader)");
    
    while (true) {
        let addr = parseInt(prompt("Enter Register address to read:"));
        let qty = parseInt(prompt("Enter quantity:"));

        try {
            let resp = await client.readHoldingRegisters(addr, qty);
            console.log("Read Response:", resp.response.body.valuesAsArray);
        } catch (err) {
            console.log("Read failed:", err?.message || err);
        }
    }
});

socket.on("error", (err) => {
    console.log("Connection Error (Reader):", err);
});

socket.connect(options);


