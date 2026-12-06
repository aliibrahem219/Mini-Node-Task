const database = require("./database");
const httpServer = require("./http");
const { initSocket } = require("./socket");
const { config } = require("dotenv");


config({
  path: `.env.${process.env.NODE_ENV || "development"}`,
});

const PORT = process.env.PORT || 5200;

database.connect(process.env.DB_URL);

database.connection.on("connected", () => {
  const Server = httpServer.listen(PORT, () => {
    console.log(`Server Listening On Port ${PORT}`);
  });
  initSocket(Server);


  process.on("SIGINT", async () => {
    if (database.connection.readyState) {
      await database.connection.close();
    }

    Server.close((err) => {
      console.log(`Error On Close Server: ${err?.message ?? err}`);
    });
  });

  Server.on("error", (err) => {
    console.log(`Http Server Error: ${err?.message ?? err}`);
  });
});
