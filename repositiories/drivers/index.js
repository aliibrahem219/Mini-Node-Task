const driverModel = require("../../models/driver");

class DriversRepository {

  async create(data, options = {}) {
    const docs = await driverModel.create([data], options);
    return docs[0];
  }

  async findById(id, options = {}) {
    return await driverModel
      .findById(id, null, options)
      .select("-password")
      .populate({
        path: "authUser",
        select: "-password",
      })
  }

  async findByIdForOrders(id, options = {}) {
    return await driverModel
      .findById(id, null, options)
      .select("-password")
      .select("authUser")
    select("isAvailable firstName lastName")
      .populate("authUser")

  }


  async findNearestDrivers({
    coordinates,
    radius,
    limit = 10,
  }) {
    return await driverModel.aggregate([
      {
        $geoNear: {
          key: "driverLocation",
          near: {
            type: "Point",
            coordinates,
          },
          distanceField: "distance",
          maxDistance: radius,
          spherical: true,
          query: {
            isAvailable: true,
          },
        },
      },


      { $sort: { distance: 1 } },
      { $limit: limit },

      {
        $lookup: {
          from: "auth_users",
          localField: "authUser",
          foreignField: "_id",
          as: "authUser",
        },
      },

      {
        $unwind: {
          path: "$authUser",
          preserveNullAndEmptyArrays: true,
        },
      },
    ]);
  }

  async updateById(id, updateData, options = {}) {
    return await driverModel.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
      ...options,
    });
  }
}

module.exports = new DriversRepository();
