id="auth001"
const router = require("express").Router();
const User = require("./models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// REGISTER
router.post("/register", async (req, res) => {
  const { name, email, password } = req.body;

  const exists = await User.findOne({ email });
  if(exists) return res.status(400).json("User exists");

  const hash = await bcrypt.hash(password, 10);

  const user = await User.create({ name, email, password: hash });

  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);

  res.json({ token, user });
});

// LOGIN
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if(!user) return res.status(400).json("No user");

  const valid = await bcrypt.compare(password, user.password);
  if(!valid) return res.status(400).json("Wrong password");

  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);

  res.json({ token, user });
});

module.exports = router;

id="mid001"
const jwt = require("jsonwebtoken");

module.exports = function(req,res,next){
  const token = req.header("Authorization");

  if(!token) return res.status(401).json("Access denied");

  try{
    const verified = jwt.verify(token, process.env.JWT_SECRET);
    req.user = verified;
    next();
  }catch{
    res.status(400).json("Invalid token");
  }
}