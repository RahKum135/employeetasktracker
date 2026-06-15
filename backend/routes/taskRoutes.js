const express = require("express");
const router = express.Router();
const Task = require("../models/Task");

const keycloakAuth = require("../middleware/keycloak");
const allowedRoles = require("../middleware/roleCheck");

router.get(
  "/:id",
  keycloakAuth,
  allowedRoles(["admin", "employee"]),
  async (req, res) => {

    const task = await Task.findById(req.params.id);

    res.json(task);

  }
);
//  ADMIN ONLY: Create task
router.post(
  "/",
  keycloakAuth,
  allowedRoles(["admin"]),
  async (req, res) => {
    const task = await Task.create(req.body);
    res.json(task);
  }
);

//  BOTH: View tasks (admin + employee)
router.get(
  "/",
  keycloakAuth,
  allowedRoles(["admin", "employee"]),
  async (req, res) => {
    const tasks = await Task.find();
     console.log("TASKS FROM DB =", tasks);
    res.json(tasks);
  }
);

//  EMPLOYEE: Update status only (we will improve later)
router.put(
  "/:id",
  keycloakAuth,
  allowedRoles(["admin", "employee"]),
  async (req, res) => {
    const task = await Task.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.json(task);
  }
);

//  ADMIN ONLY: Delete
router.delete(
  "/:id",
  keycloakAuth,
  allowedRoles(["admin"]),
  async (req, res) => {
    await Task.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
  }
);

module.exports = router;