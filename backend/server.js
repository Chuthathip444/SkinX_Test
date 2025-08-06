const express = require("express");
const cors = require("cors");
const app = express();
const authRoutes = require("./Routes/authRoutes");
const postRoutes = require('./Routes/postRoutes');

app.use(cors());
app.use(express.json());

app.use("/api", authRoutes); 
app.use("/api", postRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
