const polyline = require("@mapbox/polyline");
const ordersRepository = require("../../repositiories/orders");
const driversRepository = require("../../repositiories/drivers");
const redisClient = require("../../helpers/redis");
const { getIO } = require("../../socket");


const encodePath = (points) => {
  const coords = points
    .map((p) => (Array.isArray(p) ? p : p.location))
    .filter((loc) => Array.isArray(loc) && loc.length === 2)
    .map(([lng, lat]) => [lat, lng]);
  return coords.length ? polyline.encode(coords) : null;
};

class ordersService {
  async createOrder(data) {
    return ordersRepository.create({
      customer: data.customer,
      driver: null,
      status: "requested",
    });
  }

  async acceptOrder({ orderId, driverId }) {
    const order = await ordersRepository.findById(orderId);
    if (!order) throw new Error("Order Not Found !!");
    if (order.status !== "requested") {
      throw new Error("Order Is No Longer Available !!");
    }

    const driver = await driversRepository.updateById(driverId, {
      isAvailable: false,
    });
    if (!driver) throw new Error("Driver Not Found !!");

    const updatedOrder = await ordersRepository.updateById(orderId, {
      driver: driverId,
      status: "driver_accepted",
    });

    getIO().to(`order_${orderId}`).emit("order_accepted", {
      orderId,
      driverId,
    });

    return { updatedOrder, driver };
  }
  /**
   * Here we unlock the driver avilibilty and complete the order
   * we save the coords in redis as polyline in database 
   */
  async completeOrder({ orderId, driverId }) {
    const order = await ordersRepository.findOne({
      _id: orderId,
      driver: driverId,
      status: "driver_accepted",
    });
    if (!order) throw new Error("Order Not Found !!");

    const path = await redisClient.lRange(`order:${orderId}:path`, 0, -1);
    console.log(path)
    const pathPolyline = encodePath(path.map((p) => JSON.parse(p)));
    console.log(pathPolyline)
    await driversRepository.updateById(driverId, { isAvailable: true });

    const updatedOrder = await ordersRepository.updateById(orderId, {
      status: "completed",
      pathPolyline,
    });

    await redisClient.del(`order:${orderId}:path`);

    const io = getIO();
    const room = `order_${orderId}`;
    io.to(room).emit("order_completed", { orderId });
    io.in(room).socketsLeave(room);

    return updatedOrder;
  }
  /**
   * Here if the order is still on the way ( this virtual status not a full lifecycle )
   * we can see the coords we saved in redis 
   * if the order is completed we save the coodrs in polyline to save memory and when we need it
   * we decoded the polyline to see coodrs
   */
  async getSingleOrder(orderId) {
    const order = await ordersRepository.findById(orderId);
    if (!order) throw new Error("Order Not Found !!");

    if (order.status === "driver_accepted") {
      const path = await
        redisClient.lRange(`order:${orderId}:path`, 0, -1)

      const parse = (arr) => arr.map((p) => JSON.parse(p));




      const livePath = parse(path);

      return {
        ...order.toObject(),
        livePath,

      };
    }
    if (order.status === "completed") {
      const decoded = order.pathPolyline
        ? polyline.decode(order.pathPolyline)
        : [];

      const coords = decoded.map(([lng, lat]) => ({ lng, lat }));
      return {
        ...order.toObject(),
        coords,

      };
    }
    return order;
  }


}

module.exports = new ordersService();