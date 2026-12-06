const { Server } = require("socket.io");
const { createAdapter } = require("@socket.io/redis-adapter");
const redisClient = require("../helpers/redis");
let io;

async function initSocket(httpServer) {
  if (io) return io;

  io = new Server(httpServer, {
    cors: { origin: "*" },
  });

  const pubClient = redisClient;
  if (!pubClient.isOpen) await pubClient.connect();

  const subClient = pubClient.duplicate();
  await subClient.connect();

  io.adapter(createAdapter(pubClient, subClient));

  io.on("connection", (socket) => {
    console.log(" Connected:", socket.id);


    socket.on("join_order", async ({ orderId }) => {
      if (!orderId) return;

      const room = `order_${orderId}`;
      socket.join(room);
    });
    socket.on("driver_location_update", (d) => console.log("Driver location:", d));
    socket.on("order_completed", async ({ orderId }) => {
      socket.leave(`order_${orderId}`);
      console.log(` Cleaned order room: ${orderId}`);
    });

    socket.on("disconnect", () => {
      console.log(" Disconnected:", socket.id);
    });
  });

  return io;
}

function getIO() {
  if (!io) throw new Error("Socket not initialized");
  return io;
}

module.exports = { initSocket, getIO };
