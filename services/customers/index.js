const customersRepository = require("../../repositiories/customers");
const authUsersRepository = require("../../repositiories/auth_users");
const driversService = require("../drivers");
const rolesRepository = require("../../repositiories/roles");
const {
  hashingUtils,
  generateTokenUtils,
} = require("../../utils");
const mongoose = require("mongoose");
const redisClient = require("../../helpers/redis");
class CustomersService {
  async registerCustomer(customerData) {
    const session = await mongoose.startSession();
    session.startTransaction();
    try {
      const existingCustomer = await authUsersRepository.findByUserName(
        customerData.userName,
        { session },
      );

      if (existingCustomer) {
        throw new Error("User Name Already Used !!");
      }


      const hashedPassword = await hashingUtils.hash(customerData.password);

      const customer = await customersRepository.create(customerData, { session });


      const role = await rolesRepository.findByName("Customer", { session });

      const authUserData = {
        userName: customerData.userName,
        userType: customerData.userType,
        password: hashedPassword,
        profile: customer._id,
        roles: role._id,
      };

      const authUser = await authUsersRepository.create(authUserData, {
        session,
      });

      // add one to one relation
      customer.authUser = authUser._id;
      await customer.save({ session });

      const token = await generateTokenUtils.generateToken(
        authUser._id,
        authUser.tokenVersion,
        authUser.userName,
      );
      await session.commitTransaction();
      session.endSession();
      authUser.password = undefined;
      return { authUser, customer, token };
    } catch (err) {
      await session.abortTransaction();
      throw err;
    } finally {
      session.endSession();
    }
  }
  async updateCustomerLocation(customerId, newLocation) {
    const customer = await customersRepository.findById(customerId);
    if (!customer) {
      throw new Error("Customer Not Found !!");
    }
    const updatedCustomer = await customersRepository.updateById(customerId, {
      customerLocation: newLocation,
    });
    if (!updatedCustomer) {
      throw new Error("Can Not Update Your Account !!");
    }
    return updatedCustomer.customerLocation;
  }
  /*
   This service to get the nearest drivers depending on the customer location .
   Customer location saved in database and the service "updateCustomerLocation"
   is responsible for select the location 
   This service retuen the nearest drivers with the distance
  */
  async findNearestDrivers(customerId) {
    const customer = await customersRepository.findById(customerId);
    if (!customer) {
      throw new Error("customer Not Found !!");
    }
    // here we used a external servie to search 
    const drivers = await driversService.findNearestDrivers(customer.customerLocation)
    return drivers
  }

}

module.exports = new CustomersService();
