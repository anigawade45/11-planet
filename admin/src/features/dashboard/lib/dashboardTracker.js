/**
 * Helper class to track telemetry performance, sync cycles, and client errors
 */
export class DashboardTracker {
  /**
   * Tracks the initiation of dashboard data synchronization
   */
  static logSyncStart() {
    console.log('[Dashboard Tracker] Init telemetry data synchronization cycle.');
  }

  /**
   * Logs a successful sync cycle with summary stats
   * @param {Object} stats The telemetry stats object
   */
  static logSyncSuccess(stats) {
    console.info(
      `[Dashboard Tracker] Sync Complete. Users: ${stats.totalUsers || 0}, Internships: ${stats.activeInternships || 0}`
    );
  }

  /**
   * Tracks telemetry sync failure errors
   * @param {Error|string} error 
   */
  static logSyncFailure(error) {
    console.error('[Dashboard Tracker] Synchronization error encountered:', error);
  }
}
export default DashboardTracker;
