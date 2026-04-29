// Let's say we have an application software which keeps track of what features client programs are accessing.
// Every time a client program connects to the application software, a log entry is created with Timestamp, Feature name, Client Id. Every day there is one big log file with all these entries and for every day we have a new file.
// Given log files from two different days, we want to generate a list of clients that meet the criteria of: i) they connected both the days, and ii) they accessed at least two unique features
// Timestamp, Feature name, Client Id.
// Zoom is a program,
// I/p: Log1, log 2
// Log 1: 120pm Share screen Client ID 2
// 	    130pm  Record  Client ID 2
// Log 2: 1:40pm Share Screen Client ID 2
// Common Client between Both the log files
// 1. Go through the log file, 1 and find out client ids and its respective feature name - {No Case sensitive)
// 2. We need to check the client IDs   in Log file 1 matches with the one log file 2
// 3. Look for unique features
// Log files: Two arrays of objects;
// Log 1: [0: {time: 120pm , feature: Share screen, clientID: 2}
// 	  1:  { 130pm  Record  Client ID 2}]
// Log 2: 1:40pm Share Screen Client ID 2

const log1 = [
  { time: "1:20pm", feature: "Share screen", clientID: 2 },
  { time: "1:30pm", feature: "Record", clientID: 2 },
];

const log2 = [{ time: "1:40pm", feature: "Share Screen", clientID: 2 }];

function getQualifiedClients(log1, log2) {
  const normalize = (f) => f.toLowerCase().trim();

  const map = new Map();
  // clientId -> { features: Set, inLog2: false, qualified: false }

  // Step 1: Process log1
  for (let { clientID, feature } of log1) {
    const f = normalize(feature);

    if (!map.has(clientID)) {
      map.set(clientID, {
        features: new Set(),
        inLog2: false,
        qualified: false,
      });
    }

    map.get(clientID).features.add(f);
  }

  const result = [];

  // Step 2: Process log2 (single pass, no extra map)
  for (let { clientID, feature } of log2) {
    if (!map.has(clientID)) continue;

    const clientData = map.get(clientID);

    // Skip if already qualified (no need to keep working)
    if (clientData.qualified) continue;

    clientData.inLog2 = true;

    const sizeBefore = clientData.features.size;
    clientData.features.add(normalize(feature));

    // Check if now qualifies
    if (clientData.inLog2 && clientData.features.size >= 2) {
      clientData.qualified = true;
      result.push(clientData);
    }
  }

  return result;
}
console.log(getQualifiedClients(log1, log2));
