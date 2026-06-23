import { useState, useEffect, useCallback } from 'react';
import * as dashboardApi from '../apis/dashboardApi';
import { STATS_METADATA, INITIAL_ACTIVITY_DATA } from '../constants/dashboardConstants';
import { formatStatsCardValues, processRecentItems } from '../utils/dashboardUtils';
import DashboardTracker from '../lib/dashboardTracker';

// Fallback mock telemetry data
import { MOCK_STATS_DATA, MOCK_COURSES_DATA, MOCK_INTERNSHIPS_DATA } from '../data/mockTelemetry';

/**
 * Custom React hook to manage dashboard loading states, telemetry data-fetching,
 * formatting, error fallback logs, and synchronization triggers.
 */
export const useDashboardData = () => {
  const [isLoading, setIsLoading] = useState(true);
  
  // Set initial structure based on static metadata config
  const [stats, setStats] = useState(
    STATS_METADATA.map(meta => ({ ...meta, value: '0' }))
  );
  const [activityData, setActivityData] = useState(INITIAL_ACTIVITY_DATA);
  const [recentItems, setRecentItems] = useState([]);

  /**
   * Synchronizes telemetry statistics, course items, and internship metrics from API.
   * If the API fails, automatically falls back to development mock data.
   */
  const syncData = useCallback(async () => {
    try {
      setIsLoading(true);
      DashboardTracker.logSyncStart();

      const [statsRes, coursesRes, internshipsRes] = await Promise.all([
        dashboardApi.getStats(),
        dashboardApi.getCourses(),
        dashboardApi.getInternships()
      ]);

      let rawStats = {};
      let rawActivity = INITIAL_ACTIVITY_DATA;
      let rawCourses = [];
      let rawInternships = [];

      if (statsRes.data && statsRes.data.success) {
        rawStats = statsRes.data.stats || {};
        if (statsRes.data.activityData) {
          rawActivity = statsRes.data.activityData;
        }
      }

      if (coursesRes.data && coursesRes.data.success) {
        rawCourses = coursesRes.data.data || [];
      }

      if (internshipsRes.data && internshipsRes.data.success) {
        rawInternships = internshipsRes.data.internships || [];
      }

      // Apply formatting and data processing utils
      setStats(formatStatsCardValues(rawStats, STATS_METADATA));
      setActivityData(rawActivity);
      setRecentItems(processRecentItems(rawCourses, rawInternships));
      
      DashboardTracker.logSyncSuccess(rawStats);
    } catch (error) {
      DashboardTracker.logSyncFailure(error);
      
      console.warn('[Dashboard Hook] Telemetry fetch failed. Reverting to offline mock data.');
      
      const rawStats = MOCK_STATS_DATA.stats;
      const rawActivity = MOCK_STATS_DATA.activityData;
      const rawCourses = MOCK_COURSES_DATA.data;
      const rawInternships = MOCK_INTERNSHIPS_DATA.internships;

      setStats(formatStatsCardValues(rawStats, STATS_METADATA));
      setActivityData(rawActivity);
      setRecentItems(processRecentItems(rawCourses, rawInternships));
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    syncData();
  }, [syncData]);

  return {
    isLoading,
    stats,
    activityData,
    recentItems,
    syncData
  };
};

export default useDashboardData;
