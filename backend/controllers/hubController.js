
const Hub = require("../models/Hub");

async function getHubs(req, res, next) {
  try {
    const hubs = await Hub.find().sort({ name: 1 });

    res.status(200).json({
      success: true,
      count: hubs.length,
      hubs
    });
  } catch (error) {
    next(error);
  }
}

async function toggleHubStatus(req, res, next) {
  try {
    const hub = await Hub.findById(req.params.id);

    if (!hub) {
      return res.status(404).json({
        success: false,
        message: "Hub not found"
      });
    }

    hub.isOperational = !hub.isOperational;
    await hub.save();

    res.status(200).json({
      success: true,
      message: "Hub operational status updated",
      hub
    });
  } catch (error) {
    next(error);
  }
}

module.exports = { getHubs, toggleHubStatus };
