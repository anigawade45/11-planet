/**
 * Telemetry log tracker helper for service inquiries feature.
 */
export class ServiceInquiriesTracker {
  static logFetchStart() {
    console.log('[Service Inquiries Tracker] Initiating fetch for service inquiries.');
  }

  static logFetchSuccess(count) {
    console.info(`[Service Inquiries Tracker] Successfully fetched ${count} service inquiries.`);
  }

  static logFetchFailure(error) {
    console.error('[Service Inquiries Tracker] Failed to fetch service inquiries:', error);
  }

  static logStatusUpdate(id, status) {
    console.info(`[Service Inquiries Tracker] Status of service inquiry ${id} changed to: ${status}`);
  }
}

export default ServiceInquiriesTracker;
