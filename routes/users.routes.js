const express = require("express");
const router = express.Router();
const { register, login} = require("../controllers/auth.controller");
const protect = require("../middleware/auth.middleware");
const authorize = require("../middleware/role.middleware");


const get = router.get; get( "/message", (req,res)=>{
 res.json({ message: "This route is public" });
});

const { profile } = require("../controllers/user.controller");

const get = router.get; get( "/profile", protect, profile );


const { getReports } = require("../controllers/moderator.controller");


const { deleteUser, promoteUser} = require("../controllers/admin.controller");
router.post("/register", register);
router.post("/login", login);
router.delete( "/user/:id",protect,authorize("admin"),deleteUser);
router.post( "/promote/:id", protect, authorize("admin"), promoteUser);
router.get( "/reports", protect, authorize( "moderator", "admin" ),
getReports
);


module.exports = router;