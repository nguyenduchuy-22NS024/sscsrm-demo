const path = require("node:path");
const express = require("express");
const dotenv = require("dotenv");
const helmet = require("helmet");
const compression = require("compression");
const pino = require("pino");
const pinoHttp = require("pino-http");
const { rateLimit } = require("express-rate-limit");
const { nanoid } = require("nanoid");
const { z } = require("zod");
const { sortBy } = require("lodash");
const { format, parseISO } = require("date-fns");
const { stringify } = require("csv-stringify/sync");
const sampleOrders = require("./data/orders.json");

dotenv.config({ quiet: true });

const orderSchema = z.object({
  id: z.string(),
  supplier: z.string(),
  item: z.string(),
  deliveryDate: z.iso.date(),
  status: z.enum(["Pending", "In transit", "Received"]),
});

const orders = sortBy(z.array(orderSchema).parse(sampleOrders), "deliveryDate");
const logger = pino({ level: process.env.LOG_LEVEL || "info" });
const app = express();

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(helmet());
app.use(compression());
app.use(
  pinoHttp({
    logger,
    genReqId: () => nanoid(),
    serializers: {
      req: ({ id, method, url }) => ({ id, method, url }),
    },
  }),
);
app.use("/api", rateLimit({ windowMs: 60_000, limit: 120 }));
app.use(express.static(path.join(__dirname, "public")));

app.get("/", (_request, response) => {
  const displayedOrders = orders.map((order) => ({
    ...order,
    deliveryDate: format(parseISO(order.deliveryDate), "d MMM yyyy"),
  }));
  response.render("orders", { orders: displayedOrders });
});

app.get("/api/orders", (_request, response) => {
  response.json(orders);
});

app.get("/api/orders.csv", (_request, response) => {
  const csv = stringify(orders, {
    header: true,
    columns: ["id", "supplier", "item", "deliveryDate", "status"],
  });
  response.attachment("orders.csv").send(csv);
});

if (require.main === module) {
  const host = process.env.HOST || "127.0.0.1";
  const port = Number(process.env.PORT || 4173);
  const server = app.listen(port, host, () => {
    logger.info({ host, port: server.address().port }, "Demo server listening");
  });
}

module.exports = app;
