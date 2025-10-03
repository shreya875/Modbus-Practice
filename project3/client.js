const net = require("net");
const modbus = require("jsmodbus");

const options = {
    host: "127.0.0.1",
    port: 1502
};

const socket = new net.Socket();
const client = new modbus.client.TCP(socket);

socket.on("connect", async () => {
    console.log("Connected to Modbus server");

    try {
        // Write values 1 to 100 to registers 0 to 99
        for (let i = 0; i < 100; i++) {
            let value = i + 1;
            let resp = await client.writeSingleRegister(i, value);
            console.log(`Wrote ${value} to register ${i}`);
        }

        // Read back all 100 values
        let readResp = await client.readHoldingRegisters(0, 100);
        console.log("Read Response:");
        console.log(readResp.response.body.values);
    } catch (err) {
        console.error("Operation failed:", err);
    } finally {
        socket.end(); // Close connection after operations
    }
});

socket.on("error", (err) => {
    console.error("Socket error:", err);
});

socket.connect(options);