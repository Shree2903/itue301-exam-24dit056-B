
const Hub = require("../models/Hub");
const NodeCache = require("node-cache");

const cache = new NodeCache({ stdTTL: 60 });

async function getHubs(req, res, next) {
  try {
    const cacheKey = "hubs:all";
    const cachedHubs = cache.get(cacheKey);

    if (cachedHubs) {
      res.set("X-Cache", "HIT");

      return res.status(200).json({
        success: true,
        count: cachedHubs.length,
        hubs: cachedHubs
      });
    }

    const hubs = await Hub.find();

    cache.set(cacheKey, hubs);

    res.set("X-Cache", "MISS");

    return res.status(200).json({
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

    cache.del("hubs:all");

    return res.status(200).json({
      success: true,
      message: "Hub status updated successfully",
      hub
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getHubs,
  toggleHubStatus
};
