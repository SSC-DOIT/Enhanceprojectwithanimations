import { useState, useEffect } from 'react';
import {
  fetchAsanaTasks,
  calculateMetrics,
  calculateTrendData,
  calculateCategoryData,
  getCriticalTickets,
  getRecentTickets
} from '../lib/asanaClient';
import {
  criticalTickets as mockCriticalTickets,
  recentTickets as mockRecentTickets,
  tieMetrics as mockTieMetrics,
  sfdcMetrics as mockSfdcMetrics,
  tieTrendData as mockTieTrendData,
  sfdcTrendData as mockSfdcTrendData,
  tieCategoryData as mockTieCategoryData,
  sfdcCategoryData as mockSfdcCategoryData,
  tieAutomationRules,
  sfdcAutomationRules,
  Ticket,
  MetricData,
  TrendDataPoint,
  CategoryData
} from '../lib/mockData';

export interface AsanaDataState {
  criticalTickets: Ticket[];
  recentTickets: Ticket[];
  tieMetrics: MetricData;
  sfdcMetrics: MetricData;
  tieTrendData: TrendDataPoint[];
  sfdcTrendData: TrendDataPoint[];
  tieCategoryData: CategoryData[];
  sfdcCategoryData: CategoryData[];
  tieAutomationRules: any[];
  sfdcAutomationRules: any[];
  allTickets: Ticket[];
  loading: boolean;
  error: string | null;
  isLiveData: boolean;
}

export const useAsanaData = (): AsanaDataState => {
  const [data, setData] = useState<AsanaDataState>({
    criticalTickets: mockCriticalTickets,
    recentTickets: mockRecentTickets,
    tieMetrics: mockTieMetrics,
    sfdcMetrics: mockSfdcMetrics,
    tieTrendData: mockTieTrendData,
    sfdcTrendData: mockSfdcTrendData,
    tieCategoryData: mockTieCategoryData,
    sfdcCategoryData: mockSfdcCategoryData,
    tieAutomationRules,
    sfdcAutomationRules,
    allTickets: [],
    loading: true,
    error: null,
    isLiveData: false
  });

  useEffect(() => {
    const loadData = async () => {
      try {
        // Check if Asana is configured
        const hasAsanaConfig =
          import.meta.env.VITE_ASANA_ACCESS_TOKEN &&
          import.meta.env.VITE_ASANA_WORKSPACE_GID;

        if (!hasAsanaConfig) {
          console.warn(
            'Asana API not configured. Using mock data. ' +
            'Please set VITE_ASANA_ACCESS_TOKEN and VITE_ASANA_WORKSPACE_GID in .env file.'
          );
          setData(prev => ({ ...prev, loading: false, isLiveData: false }));
          return;
        }

        // Fetch live data from Asana
        const tickets = await fetchAsanaTasks();

        if (tickets.length === 0) {
          console.warn('No tasks fetched from Asana. Using mock data.');
          setData(prev => ({ ...prev, loading: false, isLiveData: false }));
          return;
        }

        // Calculate all derived data
        const critical = getCriticalTickets(tickets);
        const recent = getRecentTickets(tickets);
        const tieMetrics = calculateMetrics(tickets, 'TIE');
        const sfdcMetrics = calculateMetrics(tickets, 'SFDC');
        const tieTrend = calculateTrendData(tickets, 'TIE');
        const sfdcTrend = calculateTrendData(tickets, 'SFDC');
        const tieCategories = calculateCategoryData(tickets, 'TIE');
        const sfdcCategories = calculateCategoryData(tickets, 'SFDC');

        setData({
          criticalTickets: critical,
          recentTickets: recent,
          tieMetrics,
          sfdcMetrics,
          tieTrendData: tieTrend,
          sfdcTrendData: sfdcTrend,
          tieCategoryData: tieCategories,
          sfdcCategoryData: sfdcCategories,
          tieAutomationRules,
          sfdcAutomationRules,
          allTickets: tickets,
          loading: false,
          error: null,
          isLiveData: true
        });

        console.log(`Successfully loaded ${tickets.length} tasks from Asana`);
      } catch (error) {
        console.error('Error loading Asana data:', error);
        setData(prev => ({
          ...prev,
          loading: false,
          error: error instanceof Error ? error.message : 'Failed to load Asana data',
          isLiveData: false
        }));
      }
    };

    loadData();
  }, []);

  return data;
};
