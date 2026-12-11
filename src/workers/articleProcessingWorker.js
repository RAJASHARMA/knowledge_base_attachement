const { parentPort, workerData } = require("worker_threads");

const content =
  typeof workerData.content === "string" ? workerData.content : "";
const words = content.trim() ? content.trim().match(/\S+/g) : [];

parentPort.postMessage({
  wordCount: words ? words.length : 0,
  attachmentCount: Number(workerData.attachmentCount) || 0,
});
