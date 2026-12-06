const { io } = require("socket.io-client");


const userId = process.argv[2] || "test-user-1";
const orderId = process.argv[3];

if (!orderId) {
  console.error("Usage: node socket_io_test.js");
  process.exit(1);
}

const socket = io("http://127.0.0.1:3030");



/**
 * This file is a test file for socket 
 * We create like a virtual client like flutter or react so we can prodcast and test socket
 */

socket.on("connect", () => {
  console.log("Client connected:", socket.id);
  socket.emit("authenticate", { userId });
  socket.emit("join_order", { orderId });
});

socket.on("authenticated", (d) => console.log("Authenticated:", d));
socket.on("order:joined", (d) => console.log("Joined order room:", d));

socket.on("order_accepted", (d) =>
  console.log("Driver", d.driverId, "accepted order", d.orderId));

socket.on("driver_location_update", (d) =>
  console.log("Driver location [lng, lat]:", d.location, "at", d.timestamp));

socket.on("order_completed", (d) => {
  console.log("Order completed:", d.orderId);
  socket.emit("order_completed", { orderId: d.orderId });
});

socket.onAny((event, ...args) => console.log("[event]", event, args));

socket.on("disconnect", () => console.log("Client disconnected"));
socket.on("connect_error", (err) => console.error("Connection error:", err.message));