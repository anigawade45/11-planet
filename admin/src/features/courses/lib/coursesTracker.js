/**
 * Telemetry log helper for Courses and Course Enrollments actions
 */
export class CoursesTracker {
  static logFetchStart() {
    console.log('[Courses Tracker] Initiating course telemetry fetch...');
  }

  static logFetchSuccess(count) {
    console.info(`[Courses Tracker] Fetched ${count} courses successfully.`);
  }

  static logStatusUpdate(id, status) {
    console.info(`[Courses Tracker] Course [${id}] status updated to: ${status}`);
  }

  static logDelete(id) {
    console.info(`[Courses Tracker] Course [${id}] deleted.`);
  }

  static logEnrollmentFetchStart() {
    console.log('[Courses Tracker] Fetching student enrollment requests...');
  }

  static logEnrollmentFetchSuccess(count) {
    console.info(`[Courses Tracker] Loaded ${count} enrollment requests.`);
  }

  static logEnrollmentStatusChange(id, status) {
    console.info(`[Courses Tracker] Enrollment [${id}] set to status: ${status}`);
  }
}

export default CoursesTracker;
