id="prj001"
const router = require("express").Router();
const auth = require("../middleware/auth");

let projects = []; // (replace with DB later)

// GET
router.get("/", auth, (req,res)=>{
  res.json(projects);
});

// ADD
router.post("/", auth, (req,res)=>{
  const { name } = req.body;
  const project = { name };

  projects.push(project);
  res.json(project);
});

module.exports = router;