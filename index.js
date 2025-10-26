import express from "express";
import indexRoutes from "./routes/indexRoutes.js";
import bodyParser from "body-parser";

// Creating express object
const app = express();

// Handling GET request
app.get("/", (req, res) => {
  res.send("Node App is " + "running on this server");
  res.end();
});

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.use("/api", indexRoutes);

// Port Number
const PORT = process.env.PORT || 5000;

// Server Setup
app.listen(PORT, console.log(`Server running on port ${PORT}`));
