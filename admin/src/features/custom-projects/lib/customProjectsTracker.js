/**
 * Telemetry log tracker helper for Custom Projects actions
 */
export class CustomProjectsTracker {
  static logFetchStart() {
    console.log('[Custom Projects Tracker] Sync custom project outline submissions...');
  }

  static logFetchSuccess(count) {
    console.info(`[Custom Projects Tracker] Loaded ${count} custom projects successfully.`);
  }

  static logStatusUpdate(id, status) {
    console.info(`[Custom Projects Tracker] Submission [${id}] set to: ${status}`);
  }
}

export default CustomProjectsTracker;
