
const express = require("express");
const router = express.Router();

const {
  bookParcel,
  getMyParcels,
  cancelParcel,
  updateParcelStatus
} = require("../controllers/parcelController");

const authGuard = require("../middleware/authGuard");
const authorize = require("../middleware/authorize");
const validateParcel = require("../middleware/validateParcel");

router.post(
  "/",
  authGuard,
  authorize("customer"),
  validateParcel,
  bookParcel
);

router.get(
  "/my",
  authGuard,
  authorize("customer"),
  getMyParcels
);

router.patch(
  "/:id/cancel",
  authGuard,
  authorize("customer"),
  cancelParcel
);

router.patch(
  "/:id/status",
  authGuard,
  authorize("agent", "admin"),
  updateParcelStatus
);

module.exports = router;
