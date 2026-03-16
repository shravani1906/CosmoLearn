const express = require("express");
const cors = require("cors");
const spaceRoutes = require("./routes/spaceRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/space", spaceRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
