const driversRepository = require("../../repositiories/drivers");
const authUsersRepository = require("../../repositiories/auth_users");
const ordersRepository = require("../../repositiories/orders");
const rolesRepository = require("../../repositiories/roles");
const mongoose = require("mongoose");
const redisClient = require("../../helpers/redis");
const { RADIUS, MAX_RADIUS } = require("../../constants/drivers");
const { getIO } = require("../../socket");
const {
  hashingUtils,
  generateTokenUtils,
} = require("../../utils");

class DriverService {
  async registerDriver(driverData) {
    const session = await mongoose.startSession();
    session.startTransaction();
    try {
      const existingDriver = await authUsersRepository.findByUserName(
        driverData.userName,
        { session },
      );

      if (existingDriver) {
        throw new Error("User Name Already Registered !!");
      }


      const hashedPassword = await hashingUtils.hash(driverData.password);

      const driver = await driversRepository.create(driverData, { session });
      const role = await rolesRepository.findByName("Driver", { session });

      const authUserData = {
        userName: driverData.userName,
        userType: driverData.userType,
        password: hashedPassword,
        profile: driver._id,
        roles: role._id,
      };


      const authUser = await authUsersRepository.create(authUserData, {
        session,
      });


      driver.authUser = authUser._id;
      await driver.save({ session });

      const token = await generateTokenUtils.generateToken(
        authUser._id,
        authUser.tokenVersion,
        authUser.userName,
      );

      await session.commitTransaction();
      session.endSession();

      return { authUser, driver, token };
    } catch (error) {
      await session.abortTransaction();
      session.endSession();
      throw error;
    }
  }
  async updateDriverLocation(driverId, newLocation) {
    const driver = await driversRepository.findById(driverId);
    if (!driver) {
      throw new Error("Driver Not Found !!");
    }
    const updatedDriver = await driversRepository.updateById(driverId, {
      driverLocation: newLocation,
    });
    if (!updatedDriver) {
      throw new Error("Can Not Update Your Account !!");
    }

    return updatedDriver.driverLocation;
  }
  /**
   * Here we update the driver location without save it in database 
   * we save the coords in redis until the order status become complete, after that 
   * we save the latest location in database 
   * we don't update the driver location in every request to reduce the operation on memoery 
   */
  async updateDriverLocationForTraking(driverId, isDriverAvilable, newLocation, orderId) {
    const order = await ordersRepository.findByIdForTraking(orderId);
    if (!order) return true;

    const room = `order_${orderId}`;

    const payload = {
      orderId,
      driverId,
      isDriverAvilable,
      location: newLocation.coordinates,
      timestamp: Date.now(),
    };

    if (order.status === "driver_accepted") {
      const pathKey = `order:${orderId}:path`;
      await redisClient.rPush(pathKey, JSON.stringify(payload.location));
      await redisClient.lTrim(pathKey, -1000, -1);


      getIO().to(room).emit("driver_location_update", payload);
    }

    if (order.status === "completed") {
      const updatedDriver = await driversRepository.updateById(driverId, {
        driverLocation: newLocation,
      });
      if (!updatedDriver) throw new Error("Can Not Update Your Account !!");
    }

    return true;
  }


  /**
   *  This service calc the distance between the location and the drivers and return
   * the nearest in round 200m and looping to become 2000m unitl it find a drivers
   * 
   */
  async findNearestDrivers(location) {
    const startCoords = location.coordinates;

    let drivers = [];
    let radius = RADIUS;

    while (radius <= MAX_RADIUS && drivers.length === 0) {
      drivers = await driversRepository.findNearestDrivers({
        coordinates: startCoords,
        radius,

      });

      if (!drivers.length) {
        radius += 200;
      } else {
        break;
      }
    }

    return drivers

  }

}

module.exports = new DriverService();
