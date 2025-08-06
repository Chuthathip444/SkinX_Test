const bcrypt = require("bcrypt");
const db = require("../Config/db");

exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);

    const sql = "INSERT INTO register (`name`, `email`, `password`) VALUES (?, ?, ?)";
    const values = [name, email, hashedPassword];

    db.query(sql, values, (err, result) => {
      if (err) {
        console.error("Insert Error:", err);
        return res.status(500).json("Database error");
      }
      return res.status(201).json({ message: "Register success" });
    });
  } catch (err) {
    console.error(err);
    res.status(500).json("Server error");
  }
};

exports.login = (req, res) => {
  const { email, password } = req.body;

  const sql = "SELECT * FROM register WHERE email = ?";
  db.query(sql, [email], async (err, data) => {
    if (err) return res.status(500).json("Database error");

    if (data.length === 0) return res.status(401).json("User not found");

    const user = data[0];
    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) return res.status(401).json("Invalid password");

    return res.status(200).json({
      message: "Login success",
      user: {
        id: user.id,
        name: user.name,
        email: user.email
      }
    });
  });
};
