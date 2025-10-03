// server.js

const net = require("net");
const modbus = require("jsmodbus");

// Create a Modbus server holding register buffer (e.g., 100 registers)
const holdingRegisters = Buffer.alloc(100 * 2); // 100 registers * 2 bytes each

// Create TCP server
const server = net.createServer(socket => {
    const serverOptions = {
        holding: holdingRegisters,
    };

    const serverClient = new modbus.server.TCP(socket, serverOptions);

    console.log("New client connected");

    serverClient.on("readHoldingRegisters", (req, reply) => {
        console.log(`Read request: Address=${req.address}, Quantity=${req.quantity}`);
        reply(); // Acknowledge with default data
    });

    serverClient.on("preWriteSingleRegister", (value, address) => {
        console.log(`Write request: Address=${address}, Value=${value}`);
    });

    serverClient.on("error", err => {
        console.log("Modbus server client error:", err);
    });
});

const PORT = 1502;

server.listen(PORT, () => {
    console.log(`Modbus TCP Server is running on port ${PORT}`);
});
