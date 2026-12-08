
const parcelEvents = require("../events/parcelEvents");

parcelEvents.on("parcel-booked", async (parcelData) => {
  try {
    const startTime = new Date().toISOString();

    console.log(
      `[NOTIFY] start ${startTime} | Tracking ID: ${parcelData.trackingId}`
    );

    await new Promise((resolve) => setTimeout(resolve, 2000));

    console.log(
      `[NOTIFY] done ${new Date().toISOString()} | Tracking ID: ${parcelData.trackingId}`
    );
  } catch (error) {
    console.error("[NOTIFY] error:", error.message);
  }
});
