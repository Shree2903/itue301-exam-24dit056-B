
const mongoose = require("mongoose");
const Parcel = require("../models/Parcel");
const Hub = require("../models/Hub");
const Customer = require("../models/User");
const parcelEvents = require("../events/parcelEvents");

async function bookParcel(req, res, next) {
  try {
    const { originHubId, destinationCity, weightKg, serviceType } = req.body;

    if (!mongoose.Types.ObjectId.isValid(originHubId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid origin hub ID"
      });
    }

    const hub = await Hub.findById(originHubId);

    if (!hub || !hub.isOperational) {
      return res.status(400).json({
        success: false,
        message: "Origin hub does not exist or is not operational"
      });
    }

    const customer = await Customer.findById(req.user.id).select("email");

    if (!customer) {
      return res.status(404).json({
        success: false,
        message: "Customer not found"
      });
    }

    const charge = Math.round(
      (50 + 20 * weightKg) *
      (serviceType === "express" ? 1.5 : 1)
    );

    const trackingId =
      "SP" + Date.now() + Math.floor(1000 + Math.random() * 9000);

    const parcel = await Parcel.create({
      trackingId,
      customerId: req.user.id,
      originHubId,
      destinationCity,
      weightKg,
      serviceType,
      charge
    });

    parcelEvents.emit("parcel-booked", {
      trackingId: parcel.trackingId,
      destinationCity: parcel.destinationCity,
      email: customer.email
    });

    return res.status(201).json({
      success: true,
      message: "Parcel booked successfully",
      parcel
    });
  } catch (error) {
    next(error);
  }
}

async function getMyParcels(req, res, next) {
  try {
    const parcels = await Parcel.find({
      customerId: req.user.id
    })
      .populate("originHubId", "name city")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: parcels.length,
      parcels
    });
  } catch (error) {
    next(error);
  }
}

async function cancelParcel(req, res, next) {
  try {
    const parcel = await Parcel.findById(req.params.id);

    if (!parcel) {
      return res.status(404).json({
        success: false,
        message: "Parcel not found"
      });
    }

    if (parcel.customerId.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "You cannot cancel another customer's parcel"
      });
    }

    if (parcel.status !== "booked") {
      return res.status(400).json({
        success: false,
        message: "Only booked parcels can be cancelled"
      });
    }

    parcel.status = "cancelled";
    await parcel.save();

    res.status(200).json({
      success: true,
      message: "Parcel cancelled successfully",
      parcel
    });
  } catch (error) {
    next(error);
  }
}

async function updateParcelStatus(req, res, next) {
  try {
    const parcel = await Parcel.findById(req.params.id);

    if (!parcel) {
      return res.status(404).json({
        success: false,
        message: "Parcel not found"
      });
    }

    const FLOW = [
      "booked",
      "in-transit",
      "out-for-delivery",
      "delivered"
    ];

    const currentIndex = FLOW.indexOf(parcel.status);
    const requestedStatus = req.body.status;
    const requestedIndex = FLOW.indexOf(requestedStatus);

    if (
      currentIndex === -1 ||
      requestedIndex !== currentIndex + 1
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid status transition. Move to the next status only."
      });
    }

    parcel.status = requestedStatus;
    await parcel.save();

    res.status(200).json({
      success: true,
      message: "Parcel status updated successfully",
      parcel
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  bookParcel,
  getMyParcels,
  cancelParcel,
  updateParcelStatus
};
