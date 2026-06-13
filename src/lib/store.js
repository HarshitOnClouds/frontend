import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { mockReports } from './seed-data';

export const useStore = create(
  persist(
    (set) => ({
      reports: mockReports,
      addReport: (report) =>
        set((state) => ({
          reports: [
            {
              ...report,
              id: `REP-${Math.floor(1000 + Math.random() * 9000)}`,
              status: 'Submitted',
              createdAt: new Date().toISOString(),
            },
            ...state.reports,
          ],
        })),
      updateReportStatus: (id, newStatus, notes = '') =>
        set((state) => ({
          reports: state.reports.map((report) =>
            report.id === id
              ? {
                  ...report,
                  status: newStatus,
                  adminNotes: notes ? [...(report.adminNotes || []), { date: new Date().toISOString(), note: notes }] : report.adminNotes,
                  updatedAt: new Date().toISOString(),
                }
              : report
          ),
        })),
      assignReport: (id, department) =>
        set((state) => ({
          reports: state.reports.map((report) =>
            report.id === id
              ? {
                  ...report,
                  assignedTo: department,
                  updatedAt: new Date().toISOString(),
                }
              : report
          ),
        })),
      markAsFalse: (id, reason) =>
        set((state) => ({
          reports: state.reports.map((report) =>
            report.id === id
              ? {
                  ...report,
                  status: 'Closed',
                  resolution: 'False/Duplicate',
                  falseReason: reason,
                  updatedAt: new Date().toISOString(),
                }
              : report
          ),
        })),
    }),
    {
      name: 'issue-reporter-storage',
    }
  )
);
