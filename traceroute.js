// 執行 Traceroute
async function runTraceroute(targetIP) {
  if (isLoading) return;

  if (targetIP.length === 0) {
    return;
  }

  isLoading = true;
  routeData = [];
  probeInfo = null;

  console.log("Creating measurement...");

  try {
    const createResponse = await fetch(
      API_BASE + "/measurements",
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify({
          type: "traceroute",
          target: targetIP,

          locations: [
            {
              country: "US"
            }
          ],

          limit: 1,

          inProgressUpdates: true
        })
      }
    );

    if (!createResponse.ok) {
      const errorText = await createResponse.text();

      throw new Error(
        "Create measurement failed: " +
        createResponse.status +
        " " +
        errorText
      );
    }

    const createData = await createResponse.json();
    const measurementID = createData.id;
    console.log("Measurement ID:", measurementID);
    console.log("Measurement created: " + measurementID);
    const finalData = await waitForMeasurement(measurementID);
    console.log("Full API result:", finalData);
    await parseMeasurement(finalData);
    console.log("Finished. Hops: " + routeData.length);

  } catch (error) {
    console.error(error);

    console.log("ERROR: " + error.message);

  } finally {
    isLoading = false;
  }
}

async function waitForMeasurement(id) {
  const startTime = Date.now();
  const timeout = 60000;

  async function poll() {

    if (Date.now() - startTime > timeout) {
      throw new Error("Measurement timeout.");
    }

    const response = await fetch(
      API_BASE + "/measurements/" + id
    );

    if (!response.ok) {
      const errorText = await response.text();

      throw new Error(
        "Get measurement failed: " +
        response.status +
        " " +
        errorText
      );
    }

    const data = await response.json();

    console.log("Measurement status:", data.status);

    if (data.status !== "in-progress") {
      return data;
    }

    console.log("Measuring... " + data.status);

    await delay(700);

    return await poll();
  }

  return await poll();
}

function delay(ms) {
  return new Promise(resolve => {
    setTimeout(resolve, ms);
  });
}

// Globalping
async function parseMeasurement(data) {
  if (!data.results || data.results.length === 0) {
    throw new Error("No measurement results.");
  }

  const firstResult = data.results[0];

  probeInfo = firstResult.probe;

  const result = firstResult.result;

  if (!result || result.status !== "finished") {
    throw new Error(
      "Probe result is not finished: " +
      (result ? result.status : "missing")
    );
  }

  const hops = result.hops || [];
  routeData = [];
  for (let index = 0; index < hops.length; index++){
    curHop = hops[index];
    const validRTT = (curHop.timings || [])
      .map(timing => timing.rtt)
      .filter(value =>
        typeof value === "number" &&
        Number.isFinite(value)
      );

    // RTT
    let averageRTT = null;

    if (validRTT.length > 0) {
      averageRTT =
        validRTT.reduce((sum, value) => {
          return sum + value;
        }, 0) / validRTT.length;
    }

    let location = null;
    if (curHop.resolvedAddress) {
      location = await getLocation(curHop.resolvedAddress);
      await delay(5000);
    } 
    routeData.push({
      number: index + 1,
      ip: curHop.resolvedAddress || null,
      hostname: curHop.resolvedHostname || null,
      rtt: averageRTT,
      timings: curHop.timings || [],
      location: location
    });
  }
  console.log("Parsed route:", routeData, routeData.length);
  if(routeData[routeData.length - 1].ip !== targetIP){
    console.log("Fail hop");
    green = 'rgb(255, 44, 44)'
    loadmode = -2;
  }else{
    console.log("Success hop");
    green = 'rgb(85, 85, 255)'
    loadmode = 2;
  }
}