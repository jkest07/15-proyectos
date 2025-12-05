const express = require("express");
const app = express();

const roomsRoutes = require("./routes/roomsRoutes");
const bookingsRoutes = require("./routes/bookingsRoutes");

app.use(express.json());

app.use("/rooms", roomsRoutes);
app.use("/bookings", bookingsRoutes);

app.get("/", (req, res) => {
  res.send("API funcionando");
});


app.listen(3000, () => {
    console.log("Hotel API corriendo en http://localhost:3000");
});
