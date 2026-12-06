
const database = require("../../database");
const path = require("path")
const Permission = require("../../models/permission");
const Role = require("../../models/role");
const Group = require("../../models/group");
const { config } = require("dotenv");
config({
  path: path.resolve(__dirname, `../../.env.${process.env.NODE_ENV || "development"}`),
});
const run = async () => {

  try {

    await database.connect(process.env.DB_URL);

    const customerPermission = await Permission.findOneAndUpdate(
      { codename: "customer.permission" },
      {
        $setOnInsert: {
          name: "customer permission",
          codename: "customer.permission",
        },
      },
      { upsert: true, new: true },
    );
    const driverPermission = await Permission.findOneAndUpdate(
      { codename: "driver.permission" },
      {
        $setOnInsert: {
          name: "driver permission",
          codename: "driver.permission",
        },
      },
      { upsert: true, new: true },
    );

    const generalCustomerGroup = await Group.findOneAndUpdate(
      { name: "General Customer Group" },
      {
        $setOnInsert: {
          name: "General Customer Group",
          permissions: [customerPermission._id],
          readOnly: true,
        },
      },
      { upsert: true, new: true },
    );


    const generalDriverGroup = await Group.findOneAndUpdate(
      { name: "General Driver Group" },
      {
        $setOnInsert: {
          name: "General Driver Group",
          permissions: [driverPermission._id],
          readOnly: true,
        },
      },
      { upsert: true, new: true },
    );


    await Role.findOneAndUpdate(
      { name: "Customer" },
      {
        $setOnInsert: {
          name: "Customer",
          groups: [generalCustomerGroup._id],
          readOnly: true,
        },
      },
      { upsert: true },
    );

    await Role.findOneAndUpdate(
      { name: "Driver" },
      {
        $setOnInsert: {
          name: "Driver",
          groups: [generalDriverGroup._id],
          readOnly: true,
        },
      },
      { upsert: true },
    );

    console.log("Roles & permissions seeded");

    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

run()
