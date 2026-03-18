import { useState } from 'react';
import svgPaths from "../imports/svg-7udjpl8htr";
// Placeholder assets (figma:asset/ only works in Figma; use real PNGs in public/ when available)
const imgImage90 = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQz0AEAAOhAAGvM7VnAAAAAElFTkSuQmCC'; // 1px light bg
const imgImage258 = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiM2QjcyODAiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48cG9seWxpbmUgcG9pbnRzPSI2IDkgMTIgMTUgMTggOSIvPjwvc3ZnPg=='; // chevron down

type FilterLevel = 'PSM' | 'Region' | 'Estate';
type Priority = 'high' | 'amber' | 'low';

interface Metrics {
  movingTimeStopPercent: number;
  movingTimePercent: number; // Moving Time vs Move+Stop - Target ≥90%
  kmActualVsBaseline: number; // KM Actual vs KM Baseline - Target ≥90%
  inRoute: number;
  outOfRoute: number;
  vulnerableArea: number;
  nonVulnerableArea: number;
  areaCoveragePercent: number; // Area Coverage (Areal Rawan) - Target =100%
  patrolReported: number;
  unitBreakdown: number; // Unit Breakdown - Target ≤10%
  gpsBreakdown: number; // GPS Breakdown - Target ≤10%
  disiplinUpload: number; // Disiplin Upload - Target =100%
  unreported: number;
  managerCommentPercent: number; // Komentar Manager - Target ≥90%
  managerCommentCount: string;
  theftReportPercent: number; // Theft Report Approved - Target =100%
  theftReportCount: string;
  profilingPercent: number; // Profiling - Target ≥95%
}

interface EstateData {
  code: string;
  name: string;
  priority: Priority;
  metrics: Metrics;
}

interface RegionData {
  code: string;
  name: string;
  priority: Priority;
  estates: EstateData[];
  metrics: Metrics;
}

interface PSMData {
  code: string;
  name: string;
  priority: Priority;
  regions: RegionData[];
  metrics: Metrics;
}

// Helper function to generate estate with varied metrics
const genEstate = (code: string, priority: Priority): EstateData => {
  const baseMetrics: Record<Priority, Metrics> = {
    high: { 
      movingTimeStopPercent: 58, 
      movingTimePercent: 42, 
      kmActualVsBaseline: 72, 
      inRoute: 88, 
      outOfRoute: 122, 
      vulnerableArea: 24, 
      nonVulnerableArea: 6, 
      areaCoveragePercent: 78, 
      patrolReported: 38, 
      unitBreakdown: 35, 
      gpsBreakdown: 20, 
      disiplinUpload: 68, 
      unreported: 7, 
      managerCommentPercent: 52, 
      managerCommentCount: '208/400', 
      theftReportPercent: 65, 
      theftReportCount: '39/60', 
      profilingPercent: 68 
    },
    amber: { 
      movingTimeStopPercent: 35, 
      movingTimePercent: 65, 
      kmActualVsBaseline: 88, 
      inRoute: 142, 
      outOfRoute: 68, 
      vulnerableArea: 14, 
      nonVulnerableArea: 16, 
      areaCoveragePercent: 93, 
      patrolReported: 58, 
      unitBreakdown: 13, 
      gpsBreakdown: 11, 
      disiplinUpload: 87, 
      unreported: 7, 
      managerCommentPercent: 87, 
      managerCommentCount: '348/400', 
      theftReportPercent: 94, 
      theftReportCount: '56/60', 
      profilingPercent: 91 
    },
    low: { 
      movingTimeStopPercent: 8, 
      movingTimePercent: 92, 
      kmActualVsBaseline: 96, 
      inRoute: 192, 
      outOfRoute: 18, 
      vulnerableArea: 6, 
      nonVulnerableArea: 24, 
      areaCoveragePercent: 100, 
      patrolReported: 78, 
      unitBreakdown: 6, 
      gpsBreakdown: 5, 
      disiplinUpload: 100, 
      unreported: 4, 
      managerCommentPercent: 96, 
      managerCommentCount: '384/400', 
      theftReportPercent: 100, 
      theftReportCount: '60/60', 
      profilingPercent: 98 
    }
  };
  return { code, name: code, priority, metrics: baseMetrics[priority] };
};

// Hierarchical data structure with ALL REGIONS and ESTATES
const hierarchicalData: PSMData[] = [
  {
    code: 'psm1',
    name: 'PSM 1',
    priority: 'high',
    metrics: { movingTimeStopPercent: 55, movingTimePercent: 45, kmActualVsBaseline: 73, inRoute: 92, outOfRoute: 118, vulnerableArea: 22, nonVulnerableArea: 8, areaCoveragePercent: 79, patrolReported: 40, unitBreakdown: 33, gpsBreakdown: 19, disiplinUpload: 70, unreported: 8, managerCommentPercent: 56, managerCommentCount: '224/400', theftReportPercent: 67, theftReportCount: '40/60', profilingPercent: 70 },
    regions: [
      {
        code: 'sumut',
        name: 'SUMUT',
        priority: 'high',
        metrics: { movingTimeStopPercent: 56, movingTimePercent: 44, kmActualVsBaseline: 72, inRoute: 90, outOfRoute: 120, vulnerableArea: 23, nonVulnerableArea: 7, areaCoveragePercent: 77, patrolReported: 39, unitBreakdown: 34, gpsBreakdown: 19, disiplinUpload: 69, unreported: 8, managerCommentPercent: 54, managerCommentCount: '216/400', theftReportPercent: 66, theftReportCount: '40/60', profilingPercent: 69 },
        estates: [
          genEstate('ADPE', 'high'),
          genEstate('KULE', 'high'),
          genEstate('LPYE', 'high'),
          genEstate('NRME', 'low'),
          genEstate('PBNE', 'high'),
          genEstate('PHLE', 'low'),
          genEstate('PRNE', 'high')
        ]
      },
      {
        code: 'jambi1',
        name: 'JAMBI 1',
        priority: 'amber',
        metrics: { movingTimeStopPercent: 38, movingTimePercent: 62, kmActualVsBaseline: 87, inRoute: 145, outOfRoute: 65, vulnerableArea: 13, nonVulnerableArea: 17, areaCoveragePercent: 92, patrolReported: 60, unitBreakdown: 14, gpsBreakdown: 11, disiplinUpload: 86, unreported: 8, managerCommentPercent: 86, managerCommentCount: '344/400', theftReportPercent: 93, theftReportCount: '56/60', profilingPercent: 90 },
        estates: [
          genEstate('BMRE', 'amber'),
          genEstate('BGDE', 'low'),
          genEstate('BNGE', 'low'),
          genEstate('PLKE', 'amber')
        ]
      },
      {
        code: 'jambi2',
        name: 'JAMBI 2',
        priority: 'high',
        metrics: { movingTimeStopPercent: 54, movingTimePercent: 46, kmActualVsBaseline: 74, inRoute: 95, outOfRoute: 115, vulnerableArea: 21, nonVulnerableArea: 9, areaCoveragePercent: 80, patrolReported: 42, unitBreakdown: 32, gpsBreakdown: 18, disiplinUpload: 72, unreported: 8, managerCommentPercent: 58, managerCommentCount: '232/400', theftReportPercent: 68, theftReportCount: '41/60', profilingPercent: 72 },
        estates: [
          genEstate('KILE', 'high'),
          genEstate('SAJE', 'low'),
          genEstate('SBKE', 'high'),
          genEstate('SBNE', 'high'),
          genEstate('SMKE', 'amber'),
          genEstate('SMTA', 'low'),
          genEstate('SMTE', 'amber')
        ]
      }
    ]
  },
  {
    code: 'psm2',
    name: 'PSM 2',
    priority: 'high',
    metrics: { movingTimeStopPercent: 52, movingTimePercent: 48, kmActualVsBaseline: 75, inRoute: 94, outOfRoute: 116, vulnerableArea: 22, nonVulnerableArea: 8, areaCoveragePercent: 81, patrolReported: 41, unitBreakdown: 32, gpsBreakdown: 18, disiplinUpload: 73, unreported: 9, managerCommentPercent: 58, managerCommentCount: '232/400', theftReportPercent: 70, theftReportCount: '42/60', profilingPercent: 72 },
    regions: [
      { 
        code: 'babel', 
        name: 'BABEL', 
        priority: 'high', 
        metrics: { movingTimeStopPercent: 54, movingTimePercent: 46, kmActualVsBaseline: 74, inRoute: 92, outOfRoute: 118, vulnerableArea: 23, nonVulnerableArea: 7, areaCoveragePercent: 79, patrolReported: 40, unitBreakdown: 33, gpsBreakdown: 19, disiplinUpload: 71, unreported: 8, managerCommentPercent: 56, managerCommentCount: '224/400', theftReportPercent: 68, theftReportCount: '41/60', profilingPercent: 70 }, 
        estates: [
          genEstate('BINE', 'high'),
          genEstate('BLSE', 'high'),
          genEstate('BMSE', 'high'),
          genEstate('BPAE', 'amber'),
          genEstate('BPRE', 'high'),
          genEstate('BPTE', 'high'),
          genEstate('LWSE', 'amber'),
          genEstate('LWUE', 'low'),
          genEstate('TKME', 'high'),
          genEstate('TRSE', 'high'),
          genEstate('TSWE', 'amber')
        ]
      },
      { 
        code: 'lampung', 
        name: 'LAMPUNG', 
        priority: 'amber', 
        metrics: { movingTimeStopPercent: 64, movingTimePercent: 36, kmActualVsBaseline: 75, inRoute: 138, outOfRoute: 72, vulnerableArea: 19, nonVulnerableArea: 11, areaCoveragePercent: 82, patrolReported: 46, unitBreakdown: 29, gpsBreakdown: 15, disiplinUpload: 74, unreported: 10, managerCommentPercent: 71, managerCommentCount: '284/400', theftReportPercent: 47, theftReportCount: '28/60', profilingPercent: 83 }, 
        estates: [
          genEstate('SBYE', 'amber'),
          genEstate('SMRE', 'low')
        ]
      },
      { 
        code: 'papua', 
        name: 'PAPUA', 
        priority: 'amber', 
        metrics: { movingTimeStopPercent: 66, movingTimePercent: 34, kmActualVsBaseline: 73, inRoute: 140, outOfRoute: 70, vulnerableArea: 18, nonVulnerableArea: 12, areaCoveragePercent: 80, patrolReported: 45, unitBreakdown: 30, gpsBreakdown: 15, disiplinUpload: 72, unreported: 10, managerCommentPercent: 70, managerCommentCount: '280/400', theftReportPercent: 45, theftReportCount: '27/60', profilingPercent: 82 }, 
        estates: [
          genEstate('CNDE', 'amber'),
          genEstate('MMBE', 'amber'),
          genEstate('NURE', 'low'),
          genEstate('RJWE', 'amber')
        ]
      },
      { 
        code: 'sumsel1', 
        name: 'SUMSEL 1', 
        priority: 'amber', 
        metrics: { movingTimeStopPercent: 62, movingTimePercent: 38, kmActualVsBaseline: 81, areaCoveragePercent: 78, disiplinUpload: 75, inRoute: 142, outOfRoute: 68, vulnerableArea: 17, nonVulnerableArea: 13, patrolReported: 48, unitBreakdown: 27, gpsBreakdown: 15, unreported: 10, managerCommentPercent: 73, managerCommentCount: '292/400', theftReportPercent: 49, theftReportCount: '29/60', profilingPercent: 85 }, 
        estates: [
          genEstate('BSWE', 'amber'),
          genEstate('MKNE', 'low'),
          genEstate('MTWE', 'amber'),
          genEstate('SMSE', 'amber')
        ]
      },
      { 
        code: 'sumsel2', 
        name: 'SUMSEL 2', 
        priority: 'low', 
        metrics: { movingTimeStopPercent: 48, movingTimePercent: 52, kmActualVsBaseline: 84, areaCoveragePercent: 81, disiplinUpload: 77, inRoute: 150, outOfRoute: 60, vulnerableArea: 14, nonVulnerableArea: 16, patrolReported: 58, unitBreakdown: 20, gpsBreakdown: 13, unreported: 9, managerCommentPercent: 78, managerCommentCount: '312/400', theftReportPercent: 60, theftReportCount: '36/60', profilingPercent: 88 }, 
        estates: [
          genEstate('SBGE', 'low'),
          genEstate('SENE', 'low'),
          genEstate('SKME', 'low'),
          genEstate('SLGE', 'low'),
          genEstate('SLME', 'amber'),
          genEstate('SMIE', 'low'),
          genEstate('SPGE', 'low'),
          genEstate('SSLE', 'low')
        ]
      }
    ]
  },
  {
    code: 'psm3',
    name: 'PSM 3',
    priority: 'amber',
    metrics: { movingTimeStopPercent: 36, movingTimePercent: 64, kmActualVsBaseline: 89, inRoute: 148, outOfRoute: 62, vulnerableArea: 13, nonVulnerableArea: 17, areaCoveragePercent: 94, patrolReported: 62, unitBreakdown: 12, gpsBreakdown: 10, disiplinUpload: 89, unreported: 8, managerCommentPercent: 88, managerCommentCount: '352/400', theftReportPercent: 95, theftReportCount: '57/60', profilingPercent: 92 },
    regions: [
      { 
        code: 'kalsel1', 
        name: 'KALSEL 1', 
        priority: 'amber', 
        metrics: { movingTimeStopPercent: 34, movingTimePercent: 66, kmActualVsBaseline: 90, inRoute: 150, outOfRoute: 60, vulnerableArea: 12, nonVulnerableArea: 18, areaCoveragePercent: 95, patrolReported: 64, unitBreakdown: 11, gpsBreakdown: 9, disiplinUpload: 91, unreported: 7, managerCommentPercent: 90, managerCommentCount: '360/400', theftReportPercent: 96, theftReportCount: '58/60', profilingPercent: 93 }, 
        estates: [
          genEstate('BAME', 'amber'),
          genEstate('BMLE', 'low'),
          genEstate('KNTE', 'low'),
          genEstate('SKPE', 'amber'),
          genEstate('SPNE', 'low'),
          genEstate('TLTE', 'amber')
        ]
      },
      { 
        code: 'kalsel2', 
        name: 'KALSEL 2', 
        priority: 'high', 
        metrics: { movingTimeStopPercent: 57, movingTimePercent: 43, kmActualVsBaseline: 71, inRoute: 86, outOfRoute: 124, vulnerableArea: 25, nonVulnerableArea: 5, areaCoveragePercent: 76, patrolReported: 37, unitBreakdown: 36, gpsBreakdown: 20, disiplinUpload: 67, unreported: 7, managerCommentPercent: 50, managerCommentCount: '200/400', theftReportPercent: 63, theftReportCount: '38/60', profilingPercent: 66 }, 
        estates: [
          genEstate('BKPE', 'high'),
          genEstate('PMKE', 'high'),
          genEstate('SCNE', 'amber'),
          genEstate('SMGE', 'amber'),
          genEstate('SMUE', 'amber'),
          genEstate('SNKE', 'amber'),
          genEstate('SWTE', 'amber')
        ]
      },
      { 
        code: 'kaltim1', 
        name: 'KALTIM 1', 
        priority: 'low', 
        metrics: { movingTimeStopPercent: 50, movingTimePercent: 50, kmActualVsBaseline: 76, areaCoveragePercent: 74, disiplinUpload: 70, inRoute: 118, outOfRoute: 82, vulnerableArea: 16, nonVulnerableArea: 14, patrolReported: 60, unitBreakdown: 18, gpsBreakdown: 14, unreported: 8, managerCommentPercent: 70, managerCommentCount: '280/400', theftReportPercent: 62, theftReportCount: '37/60', profilingPercent: 80 }, 
        estates: [
          genEstate('GKME', 'low'),
          genEstate('MWHE', 'low'),
          genEstate('PMSE', 'low')
        ]
      },
      { 
        code: 'kaltim2', 
        name: 'KALTIM 2', 
        priority: 'amber', 
        metrics: { movingTimeStopPercent: 58, movingTimePercent: 42, kmActualVsBaseline: 68, areaCoveragePercent: 66, disiplinUpload: 63, inRoute: 105, outOfRoute: 95, vulnerableArea: 20, nonVulnerableArea: 10, patrolReported: 52, unitBreakdown: 22, gpsBreakdown: 16, unreported: 10, managerCommentPercent: 62, managerCommentCount: '248/400', theftReportPercent: 52, theftReportCount: '31/60', profilingPercent: 72 }, 
        estates: [
          genEstate('BSRE', 'amber'),
          genEstate('JLYE', 'amber'),
          genEstate('LBLE', 'amber'),
          genEstate('RPNE', 'high')
        ]
      }
    ]
  },
  {
    code: 'psm5',
    name: 'PSM 5',
    priority: 'amber',
    metrics: { movingTimeStopPercent: 37, movingTimePercent: 63, kmActualVsBaseline: 88, inRoute: 137, outOfRoute: 73, vulnerableArea: 15, nonVulnerableArea: 15, areaCoveragePercent: 93, patrolReported: 57, unitBreakdown: 13, gpsBreakdown: 11, disiplinUpload: 87, unreported: 8, managerCommentPercent: 87, managerCommentCount: '348/400', theftReportPercent: 93, theftReportCount: '56/60', profilingPercent: 91 },
    regions: [
      { 
        code: 'siak', 
        name: 'SIAK', 
        priority: 'amber', 
        metrics: { movingTimeStopPercent: 60, movingTimePercent: 40, kmActualVsBaseline: 76, areaCoveragePercent: 74, disiplinUpload: 70, inRoute: 132, outOfRoute: 83, vulnerableArea: 17, nonVulnerableArea: 13, patrolReported: 50, unitBreakdown: 25, gpsBreakdown: 15, unreported: 10, managerCommentPercent: 74, managerCommentCount: '296/400', theftReportPercent: 54, theftReportCount: '32/60', profilingPercent: 80 }, 
        estates: [
          genEstate('KNDE', 'amber'),
          genEstate('LIBE', 'low'),
          genEstate('NGLE', 'amber'),
          genEstate('PLPE', 'amber'),
          genEstate('SRKE', 'amber'),
          genEstate('SSME', 'low'),
          genEstate('UTNE', 'amber')
        ]
      },
      { 
        code: 'kamparinti', 
        name: 'KAMPAR INTI', 
        priority: 'amber', 
        metrics: { movingTimeStopPercent: 57, movingTimePercent: 43, kmActualVsBaseline: 73, areaCoveragePercent: 71, disiplinUpload: 68, inRoute: 138, outOfRoute: 77, vulnerableArea: 16, nonVulnerableArea: 14, patrolReported: 47, unitBreakdown: 28, gpsBreakdown: 15, unreported: 10, managerCommentPercent: 71, managerCommentCount: '284/400', theftReportPercent: 51, theftReportCount: '31/60', profilingPercent: 77 }, 
        estates: [
          genEstate('DMSE', 'amber'),
          genEstate('KJGE', 'amber'),
          genEstate('NMAE', 'low'),
          genEstate('NSAE', 'amber'),
          genEstate('RBKE', 'amber'),
          genEstate('RRME', 'amber')
        ]
      },
      { 
        code: 'indragiriinti', 
        name: 'INDRAGIRI INTI', 
        priority: 'low', 
        metrics: { movingTimeStopPercent: 52, movingTimePercent: 48, kmActualVsBaseline: 79, areaCoveragePercent: 76, disiplinUpload: 73, inRoute: 145, outOfRoute: 70, vulnerableArea: 15, nonVulnerableArea: 15, patrolReported: 55, unitBreakdown: 22, gpsBreakdown: 14, unreported: 9, managerCommentPercent: 77, managerCommentCount: '308/400', theftReportPercent: 58, theftReportCount: '35/60', profilingPercent: 83 }, 
        estates: [
          genEstate('BPLE', 'low'),
          genEstate('BPME', 'low'),
          genEstate('IDSE', 'low')
        ]
      },
      { 
        code: 'indragiri', 
        name: 'INDRAGIRI', 
        priority: 'amber', 
        metrics: { movingTimeStopPercent: 63, movingTimePercent: 37, kmActualVsBaseline: 71, areaCoveragePercent: 69, disiplinUpload: 66, inRoute: 125, outOfRoute: 90, vulnerableArea: 18, nonVulnerableArea: 12, patrolReported: 46, unitBreakdown: 29, gpsBreakdown: 15, unreported: 10, managerCommentPercent: 69, managerCommentCount: '276/400', theftReportPercent: 48, theftReportCount: '29/60', profilingPercent: 75 }, 
        estates: [
          genEstate('KHRE', 'amber')
        ]
      }
    ]
  },
  {
    code: 'psm6',
    name: 'PSM 6',
    priority: 'amber',
    metrics: { movingTimeStopPercent: 36, movingTimePercent: 64, kmActualVsBaseline: 89, inRoute: 133, outOfRoute: 77, vulnerableArea: 16, nonVulnerableArea: 14, areaCoveragePercent: 94, patrolReported: 56, unitBreakdown: 12, gpsBreakdown: 10, disiplinUpload: 88, unreported: 8, managerCommentPercent: 88, managerCommentCount: '352/400', theftReportPercent: 94, theftReportCount: '56/60', profilingPercent: 92 },
    regions: [
      { 
        code: 'kalteng1', 
        name: 'KALTENG 1', 
        priority: 'amber', 
        metrics: { movingTimeStopPercent: 64, movingTimePercent: 36, kmActualVsBaseline: 77, areaCoveragePercent: 75, disiplinUpload: 71, inRoute: 118, outOfRoute: 92, vulnerableArea: 19, nonVulnerableArea: 11, patrolReported: 51, unitBreakdown: 24, gpsBreakdown: 15, unreported: 10, managerCommentPercent: 71, managerCommentCount: '284/400', theftReportPercent: 51, theftReportCount: '31/60', profilingPercent: 81 }, 
        estates: [
          genEstate('HNAE', 'amber'),
          genEstate('LNGE', 'low'),
          genEstate('MSAE', 'amber'),
          genEstate('TMSE', 'amber'),
          genEstate('TPRE', 'amber')
        ]
      },
      { 
        code: 'kalteng2', 
        name: 'KALTENG 2', 
        priority: 'amber', 
        metrics: { movingTimeStopPercent: 61, movingTimePercent: 39, kmActualVsBaseline: 76, areaCoveragePercent: 74, disiplinUpload: 70, inRoute: 116, outOfRoute: 94, vulnerableArea: 18, nonVulnerableArea: 12, patrolReported: 50, unitBreakdown: 25, gpsBreakdown: 15, unreported: 10, managerCommentPercent: 70, managerCommentCount: '280/400', theftReportPercent: 50, theftReportCount: '30/60', profilingPercent: 80 }, 
        estates: [
          genEstate('BTGE', 'amber'),
          genEstate('SRGE', 'low'),
          genEstate('SSRE', 'amber'),
          genEstate('TNGE', 'amber'),
          genEstate('TRWE', 'amber')
        ]
      },
      { 
        code: 'kalteng3', 
        name: 'KALTENG 3', 
        priority: 'low', 
        metrics: { movingTimeStopPercent: 55, movingTimePercent: 45, kmActualVsBaseline: 81, areaCoveragePercent: 78, disiplinUpload: 75, inRoute: 125, outOfRoute: 85, vulnerableArea: 16, nonVulnerableArea: 14, patrolReported: 56, unitBreakdown: 21, gpsBreakdown: 14, unreported: 9, managerCommentPercent: 75, managerCommentCount: '300/400', theftReportPercent: 57, theftReportCount: '34/60', profilingPercent: 85 }, 
        estates: [
          genEstate('LGGE', 'low'),
          genEstate('MDUE', 'low'),
          genEstate('MNAE', 'low'),
          genEstate('PRDE', 'low'),
          genEstate('PURE', 'low'),
          genEstate('SMLE', 'low'),
          genEstate('SMNE', 'low'),
          genEstate('SRDE', 'low')
        ]
      },
      { 
        code: 'kalteng4', 
        name: 'KALTENG 4', 
        priority: 'amber', 
        metrics: { movingTimeStopPercent: 63, movingTimePercent: 37, kmActualVsBaseline: 75, areaCoveragePercent: 73, disiplinUpload: 70, inRoute: 112, outOfRoute: 98, vulnerableArea: 20, nonVulnerableArea: 10, patrolReported: 49, unitBreakdown: 26, gpsBreakdown: 15, unreported: 10, managerCommentPercent: 69, managerCommentCount: '276/400', theftReportPercent: 49, theftReportCount: '29/60', profilingPercent: 79 }, 
        estates: [
          genEstate('KTYE', 'amber'),
          genEstate('NHYE', 'amber'),
          genEstate('SAYE', 'high'),
          genEstate('SLNE', 'amber'),
          genEstate('SNSE', 'amber')
        ]
      },
      { 
        code: 'kalteng5', 
        name: 'KALTENG 5', 
        priority: 'amber', 
        metrics: { movingTimeStopPercent: 60, movingTimePercent: 40, kmActualVsBaseline: 76, areaCoveragePercent: 74, disiplinUpload: 70, inRoute: 114, outOfRoute: 96, vulnerableArea: 19, nonVulnerableArea: 11, patrolReported: 50, unitBreakdown: 25, gpsBreakdown: 15, unreported: 10, managerCommentPercent: 70, managerCommentCount: '280/400', theftReportPercent: 50, theftReportCount: '30/60', profilingPercent: 80 }, 
        estates: [
          genEstate('BDUE', 'amber'),
          genEstate('BSTE', 'low'),
          genEstate('KUYE', 'amber'),
          genEstate('MNTE', 'amber'),
          genEstate('SPRE', 'amber'),
          genEstate('SRAE', 'amber'),
          genEstate('TBSE', 'low')
        ]
      },
      { 
        code: 'gumas', 
        name: 'GUMAS', 
        priority: 'low', 
        metrics: { movingTimeStopPercent: 53, movingTimePercent: 47, kmActualVsBaseline: 82, areaCoveragePercent: 79, disiplinUpload: 76, inRoute: 128, outOfRoute: 82, vulnerableArea: 15, nonVulnerableArea: 15, patrolReported: 58, unitBreakdown: 20, gpsBreakdown: 13, unreported: 9, managerCommentPercent: 76, managerCommentCount: '304/400', theftReportPercent: 59, theftReportCount: '35/60', profilingPercent: 86 }, 
        estates: [
          genEstate('JLME', 'low'),
          genEstate('KJUE', 'low'),
          genEstate('MNHE', 'low')
        ]
      }
    ]
  },
  {
    code: 'psm6a',
    name: 'PSM 6A',
    priority: 'amber',
    metrics: { movingTimeStopPercent: 35, movingTimePercent: 65, kmActualVsBaseline: 89, inRoute: 131, outOfRoute: 79, vulnerableArea: 17, nonVulnerableArea: 13, areaCoveragePercent: 94, patrolReported: 54, unitBreakdown: 12, gpsBreakdown: 10, disiplinUpload: 89, unreported: 8, managerCommentPercent: 89, managerCommentCount: '356/400', theftReportPercent: 95, theftReportCount: '57/60', profilingPercent: 92 },
    regions: [
      { 
        code: 'kutaibarat1', 
        name: 'KUTAI BARAT 1', 
        priority: 'amber', 
        metrics: { movingTimeStopPercent: 60, movingTimePercent: 40, kmActualVsBaseline: 76, areaCoveragePercent: 74, disiplinUpload: 70, inRoute: 130, outOfRoute: 85, vulnerableArea: 18, nonVulnerableArea: 12, patrolReported: 52, unitBreakdown: 25, gpsBreakdown: 14, unreported: 9, managerCommentPercent: 72, managerCommentCount: '288/400', theftReportPercent: 53, theftReportCount: '32/60', profilingPercent: 80 }, 
        estates: [
          genEstate('SBAE', 'amber'),
          genEstate('SPIE', 'low'),
          genEstate('SPKE', 'amber'),
          genEstate('SPLE', 'amber')
        ]
      },
      { 
        code: 'kutaibarat2', 
        name: 'KUTAI BARAT 2', 
        priority: 'amber', 
        metrics: { movingTimeStopPercent: 58, movingTimePercent: 42, kmActualVsBaseline: 78, areaCoveragePercent: 75, disiplinUpload: 72, inRoute: 126, outOfRoute: 89, vulnerableArea: 17, nonVulnerableArea: 13, patrolReported: 54, unitBreakdown: 23, gpsBreakdown: 14, unreported: 9, managerCommentPercent: 74, managerCommentCount: '296/400', theftReportPercent: 55, theftReportCount: '33/60', profilingPercent: 82 }, 
        estates: [
          genEstate('KPHE', 'amber'),
          genEstate('SKDE', 'low'),
          genEstate('STHE', 'amber'),
          genEstate('SPAE', 'amber')
        ]
      }
    ]
  },
  {
    code: 'psm7',
    name: 'PSM 7',
    priority: 'low',
    metrics: { movingTimeStopPercent: 9, movingTimePercent: 91, kmActualVsBaseline: 95, inRoute: 188, outOfRoute: 22, vulnerableArea: 5, nonVulnerableArea: 25, areaCoveragePercent: 99, patrolReported: 76, unitBreakdown: 7, gpsBreakdown: 6, disiplinUpload: 98, unreported: 4, managerCommentPercent: 95, managerCommentCount: '380/400', theftReportPercent: 98, theftReportCount: '59/60', profilingPercent: 97 },
    regions: [
      { 
        code: 'ketapang1', 
        name: 'KETAPANG 1', 
        priority: 'low', 
        metrics: { movingTimeStopPercent: 10, movingTimePercent: 90, kmActualVsBaseline: 94, inRoute: 186, outOfRoute: 24, vulnerableArea: 6, nonVulnerableArea: 24, areaCoveragePercent: 98, patrolReported: 75, unitBreakdown: 8, gpsBreakdown: 7, disiplinUpload: 97, unreported: 4, managerCommentPercent: 94, managerCommentCount: '376/400', theftReportPercent: 97, theftReportCount: '58/60', profilingPercent: 96 }, 
        estates: [
          genEstate('KYNE', 'low'),
          genEstate('NTYE', 'low'),
          genEstate('PKWE', 'low'),
          genEstate('SKKE', 'low')
        ]
      },
      { 
        code: 'ketapang2', 
        name: 'KETAPANG 2', 
        priority: 'low', 
        metrics: { movingTimeStopPercent: 7, movingTimePercent: 93, kmActualVsBaseline: 97, inRoute: 195, outOfRoute: 15, vulnerableArea: 4, nonVulnerableArea: 26, areaCoveragePercent: 100, patrolReported: 80, unitBreakdown: 6, gpsBreakdown: 5, disiplinUpload: 100, unreported: 3, managerCommentPercent: 97, managerCommentCount: '388/400', theftReportPercent: 100, theftReportCount: '60/60', profilingPercent: 98 }, 
        estates: [
          genEstate('CDNE', 'low'),
          genEstate('DLME', 'low'),
          genEstate('GHRE', 'low'),
          genEstate('KNCE', 'low'),
          genEstate('KNNE', 'low'),
          genEstate('KNRE', 'low')
        ]
      },
      { 
        code: 'semitau', 
        name: 'SEMITAU', 
        priority: 'low', 
        metrics: { movingTimeStopPercent: 43, movingTimePercent: 57, kmActualVsBaseline: 89, areaCoveragePercent: 86, disiplinUpload: 83, inRoute: 155, outOfRoute: 60, vulnerableArea: 10, nonVulnerableArea: 20, patrolReported: 62, unitBreakdown: 18, gpsBreakdown: 12, unreported: 8, managerCommentPercent: 82, managerCommentCount: '328/400', theftReportPercent: 67, theftReportCount: '40/60', profilingPercent: 94 }, 
        estates: [
          genEstate('BLNE', 'low'),
          genEstate('KHLE', 'low'),
          genEstate('MTNE', 'low'),
          genEstate('SBRE', 'low'),
          genEstate('TNKE', 'low')
        ]
      }
    ]
  }
];

function getPriorityColor(priority: Priority): string {
  switch (priority) {
    case 'high':  return '#EC1B23';
    case 'amber': return '#F97A00';
    case 'low':   return '#005F02';
  }
}

// Skor kebun prioritas: 8 parameter dengan bobot (red < 60, orange 60–80, green > 80)
function computeScoringForItem(m: Metrics): { totalScore: number } {
  const totalTarget = (m.patrolReported || 0) + (m.unreported || 0) || 1;
  const gpsPct = totalTarget ? (m.gpsBreakdown / totalTarget) * 100 : 0;
  const unitPct = totalTarget ? (m.unitBreakdown / totalTarget) * 100 : 0;
  const inRoutePct = (m.inRoute + m.outOfRoute) > 0 ? (m.inRoute / (m.inRoute + m.outOfRoute)) * 100 : 0;

  const tb1 = (m.movingTimePercent ?? (100 - m.movingTimeStopPercent)) >= 70 ? 100 : Math.min(100, Math.round(((m.movingTimePercent ?? (100 - m.movingTimeStopPercent)) / 70) * 100));
  const tb2 = m.kmActualVsBaseline >= 90 ? 100 : Math.min(100, Math.round((m.kmActualVsBaseline / 90) * 100));
  const tb3 = inRoutePct >= 90 ? 100 : Math.min(100, Math.round((inRoutePct / 90) * 100));
  const param1 = Math.round((tb1 + tb2 + tb3) / 3);

  const param2 = gpsPct <= 10 ? 100 : Math.max(0, Math.round(100 - (gpsPct - 10) * 6));
  const param3 = unitPct <= 10 ? 100 : Math.max(0, Math.round(100 - (unitPct - 10) * 6));
  const param4 = Math.min(100, m.disiplinUpload ?? 0);
  const param5 = Math.min(100, m.managerCommentPercent ?? 0);
  const param6 = Math.min(100, m.theftReportPercent ?? 0);
  const param7 = Math.min(100, m.profilingPercent ?? 0);
  const param8 = (m.areaCoveragePercent ?? 0) >= 60 ? 100 : Math.round(((m.areaCoveragePercent ?? 0) / 60) * 100);

  const b1 = 15; const b2 = 20; const b3 = 20; const b4 = 10; const b5 = 5; const b6 = 10; const b7 = 10; const b8 = 10;
  const totalScore = Math.round(
    (param1 * b1 + param2 * b2 + param3 * b3 + param4 * b4 + param5 * b5 + param6 * b6 + param7 * b7 + param8 * b8) / 100
  );
  return { totalScore: Math.min(100, Math.max(0, totalScore)) };
}

function getScoreColor(score: number): string {
  if (score < 60) return '#EC1B23';
  if (score <= 80) return '#F97A00';
  return '#005F02';
}

export default function App() {
  const [selectedPSM, setSelectedPSM] = useState<string>('');
  const [selectedRegion, setSelectedRegion] = useState<string>('');
  const [selectedEstate, setSelectedEstate] = useState<string>('');
  const [activeLevel, setActiveLevel] = useState<FilterLevel>('PSM');
  const [selectedYear, setSelectedYear] = useState<number>(2025);
  const [selectedMonth, setSelectedMonth] = useState<number>(1);
  const [hoveredSegment, setHoveredSegment] = useState<string | null>(null);
  const [activePage, setActivePage] = useState<'overview' | 'profiling' | 'manpower' | 'manpower-history' | 'basicinfra' | 'basicinfra-history' | 'techinfra' | 'techinfra-history'>('overview');
  const [techInfraEditMode, setTechInfraEditMode] = useState(false);
  const [techInfraPatches, setTechInfraPatches] = useState<Record<string, {
    drone?: { kebutuhan?: number; aktual?: number };
    cctv?: { kebutuhan?: number; aktual?: number };
  }>>({});
  const [techInfraChartCategory, setTechInfraChartCategory] = useState<'CCTV' | 'Drone'>('CCTV');
  const [basicInfraEditMode, setBasicInfraEditMode] = useState(false);
  const [basicInfraChartCategory, setBasicInfraChartCategory] = useState<'Kendaraan Patroli' | 'Pos Jaga' | 'Parit Pengamanan' | 'Portal'>('Kendaraan Patroli');
  const [basicInfraChartSub, setBasicInfraChartSub] = useState<string>('All');
  const [basicInfraPatches, setBasicInfraPatches] = useState<Record<string, Record<string, Record<string, number>>>>({});
  const [hoveredBar, setHoveredBar] = useState<number | null>(null);
  const [sunPSMFilter, setSunPSMFilter] = useState<string>('ALL');
  const [showBasicInfraDetail, setShowBasicInfraDetail] = useState<boolean>(false);
  const [manPowerChartCategory, setManPowerChartCategory] = useState<'Secoreg' | 'Kanitpam' | 'Satpam'>('Satpam');
  const [manPowerChartSubCategory, setManPowerChartSubCategory] = useState<'All' | 'Organik' | 'BMK' | 'BUJP'>('All');
  const [manPowerBarHover, setManPowerBarHover] = useState<number | null>(null);
  const [manPowerEditMode, setManPowerEditMode] = useState(false);
  const [basicInfraHover, setBasicInfraHover] = useState<number | null>(null);
  type ManPowerPatch = {
    secoreg?: { kebutuhan?: number; pedoman?: number; aktual?: number };
    kanitpam?: { kebutuhan?: number; pedoman?: number; aktual?: number };
    satpam?: { kebutuhan?: number; pedoman?: number; aktualOrganik?: number; aktualBMK?: number; aktualBUJP?: number; totalAktual?: number };
  };
  const [manPowerPatches, setManPowerPatches] = useState<Record<string, ManPowerPatch>>({});
  const [manPowerRegionPatches, setManPowerRegionPatches] = useState<Record<string, { secoreg?: { kebutuhan?: number; pedoman?: number; aktual?: number } }>>({});

  const handleLevelChange = (level: FilterLevel) => { setActiveLevel(level); };

  const years = [2022, 2023, 2024, 2025, 2026];
  const monthNames = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

  // Monthly seed modifier — shifts metric values based on month+year
  const monthSeed = (selectedYear - 2024) * 12 + (selectedMonth - 1);

  // Apply monthly variation to metrics
  const applyMonthlyVariation = (m: Metrics): Metrics => {
    const shift = (base: number, range: number) => {
      const s = ((monthSeed * 7 + base * 3) % (range * 2 + 1)) - range;
      return Math.max(0, Math.min(100, base + s));
    };
    return {
      ...m,
      movingTimePercent: shift(m.movingTimePercent, 8),
      movingTimeStopPercent: shift(m.movingTimeStopPercent, 8),
      kmActualVsBaseline: shift(m.kmActualVsBaseline, 6),
      inRoute: Math.max(10, m.inRoute + ((monthSeed * 13) % 40) - 20),
      outOfRoute: Math.max(5, m.outOfRoute + ((monthSeed * 11) % 30) - 15),
      vulnerableArea: Math.max(1, m.vulnerableArea + ((monthSeed * 5) % 10) - 5),
      nonVulnerableArea: Math.max(1, m.nonVulnerableArea + ((monthSeed * 7) % 10) - 5),
      patrolReported: shift(m.patrolReported, 10),
      unitBreakdown: shift(m.unitBreakdown, 8),
      gpsBreakdown: shift(m.gpsBreakdown, 6),
      unreported: shift(m.unreported, 5),
      managerCommentPercent: shift(m.managerCommentPercent, 8),
      theftReportPercent: shift(m.theftReportPercent, 8),
      // Profiling donut sudah dihitung dari rata-rata 3 domain → jangan di-shift lagi
      profilingPercent: m.profilingPercent,
    };
  };

  // Monthly priority for an item
  const getMonthlyPriority = (basePriority: Priority, code: string): Priority => {
    const seed2 = (monthSeed * code.charCodeAt(0) * 3) % 9;
    if (basePriority === 'high') return seed2 < 3 ? 'amber' : 'high';
    if (basePriority === 'amber') return seed2 < 2 ? 'high' : seed2 < 5 ? 'amber' : 'low';
    return seed2 < 2 ? 'amber' : 'low';
  };

  // Profiling completion = average of Man Power, Basic Infra, Tech Infra
  const computeProfilingCompletionPercent = (): number => {
    // BASIC INFRA
    const basicInfraLabels = ['Kendaraan', 'Pos Jaga', 'Parit Pengamanan', 'Portal'];
    const profBiData = hierarchicalData.map(psm => ({
      ...psm,
      regions: psm.regions.map(region => ({
        ...region,
        estates: region.estates.map(estate => {
          const p = estate.priority;
          const kpMRKeb = 2, kpMRAkt = p === 'high' ? 1 : p === 'amber' ? 2 : 2, kpMRPed = 2;
          const kpMDKeb = 1, kpMDAkt = p === 'high' ? 0 : p === 'amber' ? 1 : 1, kpMDPed = 1;
          const pjUKeb = 1, pjUAkt = p === 'high' ? 0 : 1, pjAPed = 1, pjAKeb = 2, pjAAkt = p === 'high' ? 1 : 2;
          const pjPKeb = 2, pjPAkt = p === 'high' ? 1 : p === 'amber' ? 2 : 2;
          const pjFKeb = 1, pjFAkt = p === 'high' ? 0 : 1;
          const pjEKeb = 3, pjEAkt = p === 'high' ? 2 : p === 'amber' ? 3 : 3;
          const pjBKeb = 1, pjBAkt = p === 'high' ? 0 : 1;
          const ppP6Keb = 5, ppP6Akt = p === 'high' ? 3 : p === 'amber' ? 4 : 5;
          const ppP4Keb = 8, ppP4Akt = p === 'high' ? 5 : p === 'amber' ? 7 : 8;
          const ppP2Keb = 10, ppP2Akt = p === 'high' ? 6 : p === 'amber' ? 9 : 10;
          const porKeb = 3, porAkt = p === 'high' ? 2 : p === 'amber' ? 3 : 3;
          return {
            ...estate,
            bi: {
              kpMR: { kebutuhan: kpMRKeb, pedoman: kpMRPed, aktual: kpMRAkt },
              kpMD: { kebutuhan: kpMDKeb, pedoman: kpMDPed, aktual: kpMDAkt },
              pjU: { kebutuhan: pjUKeb, aktual: pjUAkt },
              pjA: { kebutuhan: pjAKeb, pedoman: pjAPed, aktual: pjAAkt },
              pjP: { kebutuhan: pjPKeb, aktual: pjPAkt },
              pjF: { kebutuhan: pjFKeb, aktual: pjFAkt },
              pjE: { kebutuhan: pjEKeb, aktual: pjEAkt },
              pjB: { kebutuhan: pjBKeb, aktual: pjBAkt },
              ppP6: { kebutuhan: ppP6Keb, aktual: ppP6Akt },
              ppP4: { kebutuhan: ppP4Keb, aktual: ppP4Akt },
              ppP2: { kebutuhan: ppP2Keb, aktual: ppP2Akt },
              por: { kebutuhan: porKeb, aktual: porAkt },
            },
          };
        }),
      })),
    }));
    const profAllBIRows: {
      psmCode: string;
      regionCode: string;
      estateCode: string;
      bi: typeof profBiData[0]['regions'][0]['estates'][0]['bi'];
    }[] = [];
    profBiData.forEach(psm =>
      psm.regions.forEach(region =>
        region.estates.forEach(estate => {
          profAllBIRows.push({
            psmCode: psm.code,
            regionCode: region.code,
            estateCode: estate.code,
            bi: estate.bi,
          });
        }),
      ),
    );
    const profFilteredBIRows = profAllBIRows.filter(r => {
      if (selectedEstate) return r.estateCode === selectedEstate;
      if (selectedRegion) return r.regionCode === selectedRegion;
      if (selectedPSM) return r.psmCode === selectedPSM;
      return true;
    });
    const profTotKP = {
      mrK: profFilteredBIRows.reduce((s, r) => s + r.bi.kpMR.kebutuhan, 0),
      mrA: profFilteredBIRows.reduce((s, r) => s + r.bi.kpMR.aktual, 0),
      mdK: profFilteredBIRows.reduce((s, r) => s + r.bi.kpMD.kebutuhan, 0),
      mdA: profFilteredBIRows.reduce((s, r) => s + r.bi.kpMD.aktual, 0),
    };
    const profTotPJ = {
      uK: profFilteredBIRows.reduce((s, r) => s + r.bi.pjU.kebutuhan, 0),
      uA: profFilteredBIRows.reduce((s, r) => s + r.bi.pjU.aktual, 0),
      aK: profFilteredBIRows.reduce((s, r) => s + r.bi.pjA.kebutuhan, 0),
      aA: profFilteredBIRows.reduce((s, r) => s + r.bi.pjA.aktual, 0),
      pK: profFilteredBIRows.reduce((s, r) => s + r.bi.pjP.kebutuhan, 0),
      pA: profFilteredBIRows.reduce((s, r) => s + r.bi.pjP.aktual, 0),
      fK: profFilteredBIRows.reduce((s, r) => s + r.bi.pjF.kebutuhan, 0),
      fA: profFilteredBIRows.reduce((s, r) => s + r.bi.pjF.aktual, 0),
      eK: profFilteredBIRows.reduce((s, r) => s + r.bi.pjE.kebutuhan, 0),
      eA: profFilteredBIRows.reduce((s, r) => s + r.bi.pjE.aktual, 0),
      bK: profFilteredBIRows.reduce((s, r) => s + r.bi.pjB.kebutuhan, 0),
      bA: profFilteredBIRows.reduce((s, r) => s + r.bi.pjB.aktual, 0),
    };
    const profTotPP = {
      p6K: profFilteredBIRows.reduce((s, r) => s + r.bi.ppP6.kebutuhan, 0),
      p6A: profFilteredBIRows.reduce((s, r) => s + r.bi.ppP6.aktual, 0),
      p4K: profFilteredBIRows.reduce((s, r) => s + r.bi.ppP4.kebutuhan, 0),
      p4A: profFilteredBIRows.reduce((s, r) => s + r.bi.ppP4.aktual, 0),
      p2K: profFilteredBIRows.reduce((s, r) => s + r.bi.ppP2.kebutuhan, 0),
      p2A: profFilteredBIRows.reduce((s, r) => s + r.bi.ppP2.aktual, 0),
    };
    const profTotPor = {
      k: profFilteredBIRows.reduce((s, r) => s + r.bi.por.kebutuhan, 0),
      a: profFilteredBIRows.reduce((s, r) => s + r.bi.por.aktual, 0),
    };
    const profBICatTotals = [
      { label: basicInfraLabels[0], k: profTotKP.mrK + profTotKP.mdK, a: profTotKP.mrA + profTotKP.mdA },
      {
        label: basicInfraLabels[1],
        k: profTotPJ.uK + profTotPJ.aK + profTotPJ.pK + profTotPJ.fK + profTotPJ.eK + profTotPJ.bK,
        a: profTotPJ.uA + profTotPJ.aA + profTotPJ.pA + profTotPJ.fA + profTotPJ.eA + profTotPJ.bA,
      },
      {
        label: basicInfraLabels[2],
        k: profTotPP.p6K + profTotPP.p4K + profTotPP.p2K,
        a: profTotPP.p6A + profTotPP.p4A + profTotPP.p2A,
      },
      { label: basicInfraLabels[3], k: profTotPor.k, a: profTotPor.a },
    ];
    const basicInfraPct = profBICatTotals.map(c => (c.k === 0 ? 100 : Math.min(100, Math.round((c.a / c.k) * 100))));

    // TECH INFRA
    const profTiData = hierarchicalData.map(psm => ({
      ...psm,
      regions: psm.regions.map(region => ({
        ...region,
        estates: region.estates.map(estate => {
          const p = estate.priority;
          const cctvKeb = 4,
            cctvAkt = p === 'high' ? 2 : p === 'amber' ? 3 : 4;
          const droneKeb = 1,
            droneAkt = p === 'high' ? 0 : 1;
          return { ...estate, ti: { cctv: { kebutuhan: cctvKeb, aktual: cctvAkt }, drone: { kebutuhan: droneKeb, aktual: droneAkt } } };
        }),
      })),
    }));
    const profFilteredTI = profTiData
      .flatMap(p => p.regions.flatMap(r => r.estates.map(e => ({ ...e, psmCode: p.code, regionCode: r.code }))))
      .filter(e => {
        if (selectedEstate) return e.code === selectedEstate;
        if (selectedRegion) return e.regionCode === selectedRegion;
        if (selectedPSM) return e.psmCode === selectedPSM;
        return true;
      });
    const profTotCCTV = profFilteredTI.reduce(
      (s, e) => ({ k: s.k + (e.ti?.cctv?.kebutuhan ?? 0), a: s.a + (e.ti?.cctv?.aktual ?? 0) }),
      { k: 0, a: 0 },
    );
    const profTotDrone = profFilteredTI.reduce(
      (s, e) => ({ k: s.k + (e.ti?.drone?.kebutuhan ?? 0), a: s.a + (e.ti?.drone?.aktual ?? 0) }),
      { k: 0, a: 0 },
    );
    const techItems = [
      { label: 'CCTV', kebutuhan: profTotCCTV.k, actual: profTotCCTV.a },
      { label: 'Drone Security', kebutuhan: profTotDrone.k, actual: profTotDrone.a },
    ].map(t => ({
      ...t,
      actualPct: t.kebutuhan > 0 ? Math.min(100, Math.round((t.actual / t.kebutuhan) * 100)) : 0,
    }));

    // MAN POWER
    const profMpData = hierarchicalData.map(psm => ({
      ...psm,
      regions: psm.regions.map(region => {
        const secoregRegion = { kebutuhan: 1, pedoman: 1, aktual: 1 };
        return {
          ...region,
          secoreg: secoregRegion,
          estates: region.estates.map(estate => {
            const prio = estate.priority;
            const aKan = prio === 'high' ? 0 : 1;
            const aOrg = prio === 'high' ? 14 : prio === 'amber' ? 16 : 18;
            const aBMK = prio === 'high' ? 2 : prio === 'amber' ? 1 : 1;
            const aBUJP = prio === 'high' ? 1 : prio === 'amber' ? 1 : 1;
            return {
              ...estate,
              mp: {
                secoreg: secoregRegion,
                kanitpam: { kebutuhan: 1, pedoman: 1, aktual: aKan },
                satpam: {
                  kebutuhan: 20,
                  pedoman: 18,
                  aktualOrganik: aOrg,
                  aktualBMK: aBMK,
                  aktualBUJP: aBUJP,
                  totalAktual: aOrg + aBMK + aBUJP,
                },
              },
            };
          }),
        };
      }),
    }));
    const profAllMPRows = profMpData.flatMap(psm =>
      psm.regions.flatMap(region =>
        region.estates.map(estate => ({
          psmCode: psm.code,
          regionCode: region.code,
          estateCode: estate.code,
          mp: {
            secoreg: region.secoreg,
            kanitpam: estate.mp.kanitpam,
            satpam: estate.mp.satpam,
          },
        })),
      ),
    );
    const profFilteredMPRows = profAllMPRows.filter(r => {
      if (selectedEstate) return r.estateCode === selectedEstate;
      if (selectedRegion) return r.regionCode === selectedRegion;
      if (selectedPSM) return r.psmCode === selectedPSM;
      return true;
    });
    const profGetMp = (row: typeof profAllMPRows[number]) => {
      const p = manPowerPatches[row.estateCode];
      const rp = manPowerRegionPatches[row.regionCode];
      return {
        secoreg: { ...row.mp.secoreg, ...rp?.secoreg },
        kanitpam: { ...row.mp.kanitpam, ...p?.kanitpam },
        satpam: { ...row.mp.satpam, ...p?.satpam },
      };
    };
    const profTotSec = { k: 0, p: 0, a: 0 };
    const profSeenRegion = new Set<string>();
    profFilteredMPRows.forEach(r => {
      if (!profSeenRegion.has(r.regionCode)) {
        profSeenRegion.add(r.regionCode);
        const mp = profGetMp(r);
        profTotSec.k += mp.secoreg.kebutuhan;
        profTotSec.p += mp.secoreg.pedoman;
        profTotSec.a += mp.secoreg.aktual;
      }
    });
    const profTotKan = profFilteredMPRows.reduce(
      (acc, r) => {
        const mp = profGetMp(r);
        return {
          k: acc.k + mp.kanitpam.kebutuhan,
          p: acc.p + mp.kanitpam.pedoman,
          a: acc.a + mp.kanitpam.aktual,
        };
      },
      { k: 0, p: 0, a: 0 },
    );
    const profTotSat = profFilteredMPRows.reduce(
      (acc, r) => {
        const mp = profGetMp(r);
        return {
          k: acc.k + mp.satpam.kebutuhan,
          p: acc.p + mp.satpam.pedoman,
          total: acc.total + mp.satpam.totalAktual,
        };
      },
      { k: 0, p: 0, total: 0 },
    );
    const mpRows = [
      {
        label: 'Secoreg',
        kebutuhan: profTotSec.k,
        pedoman: profTotSec.p,
        actual: `${profTotSec.a}/${profTotSec.k}`,
        aPct: profTotSec.k === 0 ? 100 : Math.round((profTotSec.a / profTotSec.k) * 100),
      },
      {
        label: 'Kanitpam',
        kebutuhan: profTotKan.k,
        pedoman: profTotKan.p,
        actual: `${profTotKan.a}/${profTotKan.k}`,
        aPct: profTotKan.k === 0 ? 100 : Math.round((profTotKan.a / profTotKan.k) * 100),
      },
      {
        label: 'Satpam',
        kebutuhan: profTotSat.k,
        pedoman: profTotSat.p,
        actual: `${profTotSat.total}/${profTotSat.k}`,
        aPct: profTotSat.k === 0 ? 100 : Math.round((profTotSat.total / profTotSat.k) * 100),
      },
    ];

    // Samakan persis dengan logic bar "Profiling Overview"
    const mpPcts = mpRows.filter(r => r.kebutuhan > 0).map(r => r.aPct);
    const overviewPctMP = mpPcts.length === 0 ? 0 : Math.round(mpPcts.reduce((s, p) => s + p, 0) / mpPcts.length);
    const biPcts = profBICatTotals.map((c, i) => ({ pct: basicInfraPct[i], k: c.k })).filter(x => x.k > 0).map(x => x.pct);
    const overviewPctBI = biPcts.length === 0 ? 0 : Math.round(biPcts.reduce((s, p) => s + p, 0) / biPcts.length);
    const tiPcts = techItems.filter(t => t.kebutuhan > 0).map(t => t.actualPct);
    const overviewPctTI = tiPcts.length === 0 ? 0 : Math.round(tiPcts.reduce((s, p) => s + p, 0) / tiPcts.length);

    // Profiling donut = rata-rata 3 nilai bar yang ditampilkan
    const actualPct = [overviewPctMP, overviewPctBI, overviewPctTI];
    const avg = actualPct.reduce((s, v) => s + v, 0) / (actualPct.length || 1);
    return Math.round(avg);
  };

  // Get current display items and metrics
  const getCurrentData = () => {
    let displayItems: Array<{ code: string; name: string; priority: Priority }> = [];
    let metrics: Metrics;
    let priorityCounts = { high: 0, amber: 0, low: 0 };

    // Helper: average metrics from an array of items
    const avgOf = (items: Metrics[], overrides?: Partial<Metrics>): Metrics => {
      if (items.length === 0) return hierarchicalData[0].metrics;
      const sum = items.reduce((acc, m) => ({
        movingTimeStopPercent: acc.movingTimeStopPercent + m.movingTimeStopPercent,
        movingTimePercent: acc.movingTimePercent + (m.movingTimePercent || 0),
        kmActualVsBaseline: acc.kmActualVsBaseline + (m.kmActualVsBaseline || 0),
        inRoute: acc.inRoute + m.inRoute,
        outOfRoute: acc.outOfRoute + m.outOfRoute,
        vulnerableArea: acc.vulnerableArea + m.vulnerableArea,
        nonVulnerableArea: acc.nonVulnerableArea + m.nonVulnerableArea,
        areaCoveragePercent: acc.areaCoveragePercent + (m.areaCoveragePercent || 0),
        patrolReported: acc.patrolReported + m.patrolReported,
        unitBreakdown: acc.unitBreakdown + m.unitBreakdown,
        gpsBreakdown: acc.gpsBreakdown + m.gpsBreakdown,
        disiplinUpload: acc.disiplinUpload + (m.disiplinUpload || 0),
        unreported: acc.unreported + m.unreported,
        managerCommentPercent: acc.managerCommentPercent + m.managerCommentPercent,
        managerCommentCount: m.managerCommentCount,
        theftReportPercent: acc.theftReportPercent + m.theftReportPercent,
        theftReportCount: m.theftReportCount,
        profilingPercent: acc.profilingPercent + m.profilingPercent,
      }), { movingTimeStopPercent:0, movingTimePercent:0, kmActualVsBaseline:0, inRoute:0, outOfRoute:0, vulnerableArea:0, nonVulnerableArea:0, areaCoveragePercent:0, patrolReported:0, unitBreakdown:0, gpsBreakdown:0, disiplinUpload:0, unreported:0, managerCommentPercent:0, managerCommentCount:'', theftReportPercent:0, theftReportCount:'', profilingPercent:0 });
      const n = items.length;
      return {
        movingTimeStopPercent: Math.round(sum.movingTimeStopPercent / n),
        movingTimePercent: Math.round(sum.movingTimePercent / n),
        kmActualVsBaseline: Math.round(sum.kmActualVsBaseline / n),
        inRoute: Math.round(sum.inRoute / n),
        outOfRoute: Math.round(sum.outOfRoute / n),
        vulnerableArea: Math.round(sum.vulnerableArea / n),
        nonVulnerableArea: Math.round(sum.nonVulnerableArea / n),
        areaCoveragePercent: Math.round(sum.areaCoveragePercent / n),
        patrolReported: Math.round(sum.patrolReported / n),
        unitBreakdown: Math.round(sum.unitBreakdown / n),
        gpsBreakdown: Math.round(sum.gpsBreakdown / n),
        disiplinUpload: Math.round(sum.disiplinUpload / n),
        unreported: Math.round(sum.unreported / n),
        managerCommentPercent: Math.round(sum.managerCommentPercent / n),
        managerCommentCount: sum.managerCommentCount,
        theftReportPercent: Math.round(sum.theftReportPercent / n),
        theftReportCount: sum.theftReportCount,
        profilingPercent: Math.round(sum.profilingPercent / n),
        ...overrides,
      };
    };

    // ─── METRICS: always based on dropdown filters only, ignores activeLevel ───
    if (selectedEstate) {
      // Show metrics for selected Estate
      let found: EstateData | undefined;
      hierarchicalData.forEach(p => p.regions.forEach(r => {
        const e = r.estates.find(e => e.code === selectedEstate);
        if (e) found = e;
      }));
      metrics = found ? found.metrics : hierarchicalData[0].metrics;
    } else if (selectedRegion) {
      // Show metrics for selected Region
      let foundRegion: RegionData | undefined;
      hierarchicalData.forEach(p => {
        const r = p.regions.find(r => r.code === selectedRegion);
        if (r) foundRegion = r;
      });
      if (foundRegion) {
        metrics = {
          ...foundRegion.metrics,
          movingTimePercent: foundRegion.metrics.movingTimePercent || (100 - foundRegion.metrics.movingTimeStopPercent),
          kmActualVsBaseline: foundRegion.metrics.kmActualVsBaseline || (foundRegion.priority === 'high' ? 72 : foundRegion.priority === 'amber' ? 85 : 93),
          areaCoveragePercent: foundRegion.metrics.areaCoveragePercent || (foundRegion.priority === 'high' ? 78 : foundRegion.priority === 'amber' ? 87 : 96),
          disiplinUpload: foundRegion.metrics.disiplinUpload || (foundRegion.priority === 'high' ? 68 : foundRegion.priority === 'amber' ? 80 : 95),
        };
      } else {
        metrics = hierarchicalData[0].metrics;
      }
    } else if (selectedPSM) {
      // Show metrics for selected PSM
      const psm = hierarchicalData.find(p => p.code === selectedPSM);
      metrics = psm ? psm.metrics : hierarchicalData[0].metrics;
    } else {
      // No filter — average of all PSMs
      metrics = avgOf(hierarchicalData.map(p => p.metrics), { managerCommentCount: '2044/2800', theftReportCount: '337/420' });
    }

    // Override Profiling metric so donut reflects average of Man Power, Basic Infra, Tech Infra
    metrics = { ...metrics, profilingPercent: computeProfilingCompletionPercent() };

    // ─── DISPLAY LIST: based on activeLevel + dropdown filters ───
    // Always show ALL items at the current level — selection only highlights, never hides others
    if (activeLevel === 'PSM') {
      if (selectedPSM) {
        const psm = hierarchicalData.find(p => p.code === selectedPSM);
        if (psm) priorityCounts[psm.priority]++;
      }
      displayItems = hierarchicalData.map(p => ({ code: p.code, name: p.name, priority: p.priority }));
      if (!selectedPSM) displayItems.forEach(item => priorityCounts[item.priority]++);
    } else if (activeLevel === 'Region') {
      if (selectedPSM) {
        const psm = hierarchicalData.find(p => p.code === selectedPSM);
        displayItems = psm ? psm.regions.map(r => ({ code: r.code, name: r.name, priority: r.priority })) : [];
      } else {
        hierarchicalData.forEach(p => {
          p.regions.forEach(r => displayItems.push({ code: r.code, name: r.name, priority: r.priority }));
        });
      }
      if (!selectedRegion) displayItems.forEach(item => priorityCounts[item.priority]++);
      else {
        const found = displayItems.find(x => x.code === selectedRegion);
        if (found) priorityCounts[found.priority]++;
      }
    } else if (activeLevel === 'Estate') {
      if (selectedRegion) {
        const psm = hierarchicalData.find(p => p.regions.some(r => r.code === selectedRegion));
        const region = psm?.regions.find(r => r.code === selectedRegion);
        displayItems = region ? region.estates.map(e => ({ code: e.code, name: e.name, priority: e.priority })) : [];
      } else if (selectedPSM) {
        const psm = hierarchicalData.find(p => p.code === selectedPSM);
        psm?.regions.forEach(r => r.estates.forEach(e => displayItems.push({ code: e.code, name: e.name, priority: e.priority })));
      } else {
        hierarchicalData.forEach(p => p.regions.forEach(r => r.estates.forEach(e => displayItems.push({ code: e.code, name: e.name, priority: e.priority }))));
      }
      if (!selectedEstate) displayItems.forEach(item => priorityCounts[item.priority]++);
      else {
        const found = displayItems.find(x => x.code === selectedEstate);
        if (found) priorityCounts[found.priority]++;
      }
    }

    // Apply monthly priority variation to display items
    displayItems = displayItems.map(item => ({
      ...item,
      priority: getMonthlyPriority(item.priority, item.code)
    }));
    // Recount after monthly variation
    priorityCounts = { high: 0, amber: 0, low: 0 };
    displayItems.forEach(item => priorityCounts[item.priority]++);

    return { displayItems, metrics: applyMonthlyVariation(metrics!), priorityCounts };
  };

  const { displayItems, metrics, priorityCounts } = getCurrentData();

  const getMetricsForDisplayItem = (code: string): Metrics | null => {
    if (activeLevel === 'PSM') return hierarchicalData.find(p => p.code === code)?.metrics ?? null;
    for (const p of hierarchicalData) {
      if (activeLevel === 'Region') { const r = p.regions.find(r => r.code === code); if (r) return r.metrics; }
      else for (const r of p.regions) { const e = r.estates.find(e => e.code === code); if (e) return e.metrics; }
    }
    return null;
  };
  const itemScores = new Map<string, number>();
  displayItems.forEach(item => {
    const base = getMetricsForDisplayItem(item.code);
    if (base) itemScores.set(item.code, computeScoringForItem(applyMonthlyVariation(base)).totalScore);
  });
  const scoreBasedPriorityCounts = { high: 0, amber: 0, low: 0 };
  itemScores.forEach(s => {
    if (s < 60) scoreBasedPriorityCounts.high++;
    else if (s <= 80) scoreBasedPriorityCounts.amber++;
    else scoreBasedPriorityCounts.low++;
  });
  // Sort by score ascending (worst first)
  const sortedDisplayItems = [...displayItems].sort((a, b) => (itemScores.get(a.code) ?? 0) - (itemScores.get(b.code) ?? 0));

  const getDropdownOptions = () => {
    const psmOptions = hierarchicalData;

    // Region options: kalau PSM dipilih → regions dari PSM itu
    // kalau tidak ada PSM dipilih → semua regions dari semua PSM
    const regionOptions = selectedPSM
      ? hierarchicalData.find(p => p.code === selectedPSM)?.regions || []
      : hierarchicalData.flatMap(p => p.regions);

    // Estate options: kalau Region dipilih → estates dari region itu
    // kalau PSM dipilih tapi tidak ada region → semua estates dari PSM itu
    // kalau tidak ada keduanya → semua estates dari semua PSM
    const estateOptions = selectedRegion
      ? (() => {
          const psm = hierarchicalData.find(p => p.regions.some(r => r.code === selectedRegion));
          return psm?.regions.find(r => r.code === selectedRegion)?.estates || [];
        })()
      : selectedPSM
      ? hierarchicalData.find(p => p.code === selectedPSM)?.regions.flatMap(r => r.estates) || []
      : hierarchicalData.flatMap(p => p.regions.flatMap(r => r.estates));

    return { psmOptions, regionOptions, estateOptions };
  };

  const { psmOptions, regionOptions, estateOptions } = getDropdownOptions();

  const getButtonLabel = (type: 'PSM' | 'Region' | 'Estate') => {
    if (type === 'PSM') {
      if (selectedPSM) {
        const psm = hierarchicalData.find(p => p.code === selectedPSM);
        return psm?.name || 'PSM';
      }
      return 'PSM';
    } else if (type === 'Region') {
      if (selectedRegion) {
        const psm = hierarchicalData.find(p => p.code === selectedPSM);
        const region = psm?.regions.find(r => r.code === selectedRegion);
        return region?.name || 'Region';
      }
      return 'Region';
    } else if (type === 'Estate') {
      if (selectedEstate) {
        let foundEstate: EstateData | undefined;
        hierarchicalData.forEach(p => {
          p.regions.forEach(r => {
            const estate = r.estates.find(e => e.code === selectedEstate);
            if (estate) foundEstate = estate;
          });
        });
        return foundEstate?.code || 'Estate';
      }
      return 'Estate';
    }
    return '';
  };

  // ── Donut arc helpers ──
  const polarXY = (cx: number, cy: number, r: number, deg: number) => {
    const rad = (deg - 90) * Math.PI / 180;
    return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
  };
  const arcPath = (cx: number, cy: number, r: number, start: number, end: number) => {
    const s = polarXY(cx, cy, r, end);
    const e = polarXY(cx, cy, r, start);
    return `M ${s.x.toFixed(2)} ${s.y.toFixed(2)} A ${r} ${r} 0 ${end - start <= 180 ? 0 : 1} 0 ${e.x.toFixed(2)} ${e.y.toFixed(2)}`;
  };

  return (
    <div
      className="relative overflow-auto"
      style={{ minHeight: '100vh', width: '100%', height: '100%', backgroundColor: '#f8f9fc' }}
    >
      {/* Sidebar: fixed width — always visible */}
      <div className="absolute top-0 left-0 bottom-0" style={{ width: 213, backgroundColor: '#2D5BE3', zIndex: 5 }} />

      {/* ── RINGKASAN (OVERVIEW) PAGE — same layout as Profiling ── */}
      {activePage === 'overview' && (
        <div className="absolute flex flex-col" style={{ left: 213, right: 0, top: 0, bottom: 0, backgroundColor: '#f8f9fc', zIndex: 2, overflow: 'hidden' }}>
          {/* Header: same as Profiling — title, filters, Welcome & profile */}
          <div className="bg-white border-b border-gray-200 shrink-0 flex items-center px-4 gap-4" style={{ minHeight: 56, height: 56 }}>
            <span className="text-[15px] font-bold text-gray-800">Ringkasan</span>
            <div className="flex items-center gap-2">
              {[
                { value: selectedPSM, placeholder: 'ALL PSM',
                  options: psmOptions.map(p => ({ code: p.code, name: p.name })),
                  onChange: (v: string) => { setSelectedPSM(v); setSelectedRegion(''); setSelectedEstate(''); setActiveLevel('PSM'); } },
                { value: selectedRegion, placeholder: 'ALL REGION',
                  options: regionOptions.map(r => ({ code: r.code, name: r.name })),
                  onChange: (v: string) => {
                    setSelectedRegion(v); setSelectedEstate(''); setActiveLevel('Region');
                    if (v && !selectedPSM) { const p = hierarchicalData.find(p => p.regions.some(r => r.code === v)); if (p) setSelectedPSM(p.code); }
                  }},
                { value: selectedEstate, placeholder: 'ALL ESTATE',
                  options: estateOptions.map(e => ({ code: e.code, name: e.name })),
                  onChange: (v: string) => {
                    setSelectedEstate(v); setActiveLevel('Estate');
                    if (v) hierarchicalData.forEach(p => p.regions.forEach(r => { if (r.estates.some(e => e.code === v)) { if (!selectedPSM) setSelectedPSM(p.code); if (!selectedRegion) setSelectedRegion(r.code); } }));
                  }},
              ].map(dd => (
                <div key={dd.placeholder} className="relative">
                  <select
                    value={dd.value}
                    onChange={e => dd.onChange(e.target.value)}
                    className="h-[36px] pl-3 pr-8 rounded-lg border border-gray-200 bg-white text-[12px] text-gray-700 font-medium appearance-none cursor-pointer hover:border-[#2845D6] focus:outline-none focus:ring-2 focus:ring-[#2845D6]/20 focus:border-[#2845D6] min-w-[140px]"
                  >
                    <option value="">{dd.placeholder}</option>
                    {dd.options.map(o => <option key={o.code} value={o.code}>{o.name}</option>)}
                  </select>
                  <span className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6"/></svg>
                  </span>
                </div>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <select value={selectedYear} onChange={e => setSelectedYear(Number(e.target.value))}
                className="h-[36px] pl-2.5 pr-7 rounded-lg border border-gray-200 bg-white text-[12px] text-gray-700 appearance-none cursor-pointer hover:border-[#2845D6] focus:outline-none focus:ring-2 focus:ring-[#2845D6]/20" style={{ width: 76 }}>
                {years.map(y => <option key={y} value={y}>{y}</option>)}
              </select>
              <select value={selectedMonth} onChange={e => setSelectedMonth(Number(e.target.value))}
                className="h-[36px] pl-2.5 pr-7 rounded-lg border border-gray-200 bg-white text-[12px] text-gray-700 appearance-none cursor-pointer hover:border-[#2845D6] focus:outline-none focus:ring-2 focus:ring-[#2845D6]/20" style={{ width: 64 }}>
                {monthNames.map((m, i) => <option key={m} value={i + 1}>{m}</option>)}
              </select>
            </div>
            <div className="flex-1" />
            <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
              <span className="text-[13px] text-gray-600 font-medium">
                Welcome, <span className="text-gray-900">{selectedEstate || selectedRegion || selectedPSM || 'Dashboard'}</span>
              </span>
              <button type="button" className="w-9 h-9 rounded-full bg-[#2845D6] flex items-center justify-center text-white shadow-sm hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-[#2845D6]/40" title="Profile">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
              </button>
            </div>
          </div>

          <div className="flex gap-3 p-4 flex-1 min-h-0 overflow-hidden" style={{ alignItems: 'stretch' }}>
            {/* Left panel: same as Profiling — level buttons, priority cards (horizontal), list */}
            <div className="flex flex-col rounded-[16px] p-4 gap-3"
              style={{ flex: '1', border: '2px solid #3B6FE8', backgroundColor: '#EBF1FC', flexShrink: 0, minWidth: 0, overflow: 'hidden' }}>
              <div className="flex gap-2">
                {(['PSM','Region','Estate'] as FilterLevel[]).map(lvl => (
                  <button key={lvl} onClick={() => handleLevelChange(lvl)}
                    className="flex-1 py-2.5 rounded-[10px] text-[13px] font-semibold shadow"
                    style={{ backgroundColor: activeLevel === lvl ? '#2845D6' : '#9CA3AF', color: 'white' }}>
                    {lvl}
                  </button>
                ))}
              </div>
              <div className="flex gap-2">
                {[
                  { label: 'Prioritas Tinggi', count: scoreBasedPriorityCounts.high,  color: '#EC1B23' },
                  { label: 'Sedang',         count: scoreBasedPriorityCounts.amber, color: '#F97A00' },
                  { label: 'Prioritas Rendah',  count: scoreBasedPriorityCounts.low,   color: '#005F02' },
                ].map(b => (
                  <div key={b.label} className="flex-1 rounded-[10px] text-white text-center py-3 px-1 shadow border border-white"
                    style={{ backgroundColor: b.color }}>
                    <p className="text-[10px] font-medium leading-tight opacity-90">{b.label}</p>
                    <p className="text-[20px] font-extrabold leading-tight">{b.count}</p>
                  </div>
                ))}
              </div>
              <div className="flex flex-col gap-2" style={{ flex: 1, minHeight: 0, overflowY: 'auto', paddingRight: 4, scrollbarWidth: 'thin', scrollbarColor: '#3B6FE8 #EBF1FC' }}>
                {sortedDisplayItems.map((item) => {
                  const isSelected = activeLevel === 'PSM' ? selectedPSM === item.code
                    : activeLevel === 'Region' ? selectedRegion === item.code
                    : selectedEstate === item.code;
                  const hasSelection = activeLevel === 'PSM' ? !!selectedPSM
                    : activeLevel === 'Region' ? !!selectedRegion
                    : !!selectedEstate;
                  const isDimmed = hasSelection && !isSelected;
                  return (
                    <button
                      key={item.code}
                      onClick={() => {
                        if (activeLevel === 'PSM') { setSelectedPSM(isSelected ? '' : item.code); setSelectedRegion(''); setSelectedEstate(''); }
                        else if (activeLevel === 'Region') { setSelectedRegion(isSelected ? '' : item.code); setSelectedEstate(''); if (!isSelected) { const psm = hierarchicalData.find(ps => ps.regions.some(r => r.code === item.code)); if (psm) setSelectedPSM(psm.code); } }
                        else { setSelectedEstate(isSelected ? '' : item.code); if (!isSelected) { hierarchicalData.forEach(ps => ps.regions.forEach(r => { if (r.estates.some(e => e.code === item.code)) { setSelectedPSM(ps.code); setSelectedRegion(r.code); } })); } }
                      }}
                      className="w-full relative rounded-[10px] overflow-hidden shadow-sm"
                      style={{
                        outline: 'none',
                        border: isSelected ? '2px solid #2845D6' : '2px solid transparent',
                        flexShrink: 0, height: 44,
                        opacity: isDimmed ? 0.42 : 1,
                        transition: 'opacity 0.15s, border 0.15s',
                      }}>
                      <div className="absolute inset-0 rounded-[8px]" style={{ backgroundColor: isSelected ? '#EBF1FC' : 'white' }} />
                      <div className="absolute left-0 top-0 h-full w-[44px] rounded-l-[8px]" style={{ backgroundColor: getScoreColor(itemScores.get(item.code) ?? 0) }} />
                      <span className="absolute inset-0 flex items-center justify-center text-[13px] font-semibold" style={{ color: isSelected ? '#2845D6' : '#1f2937' }}>{item.name}</span>
                      {isSelected && (
                        <div className="absolute right-2 top-1/2 -translate-y-1/2">
                          <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><circle cx="7" cy="7" r="7" fill="#2845D6"/><path d="M4 7l2 2 4-4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
              {/* Trend chart — below the list */}
              {(() => {
                const allMonths = monthNames;
                const trendTitle = selectedEstate ? `${selectedEstate} Trend`
                  : selectedRegion ? `${hierarchicalData.find(p => p.regions.some(r => r.code === selectedRegion))?.regions.find(r => r.code === selectedRegion)?.name || selectedRegion} Trend`
                  : selectedPSM ? `${hierarchicalData.find(p => p.code === selectedPSM)?.name} Trend`
                  : 'All PSM Trend';
                const itemsToShow = sortedDisplayItems.slice(0, 8);
                const palette = ['#2E6DA4','#EC1B23','#005F02','#F97A00','#8E44AD','#16A085','#D35400','#2980B9'];
                const getMonthVals = (item: { code: string; priority: Priority }) =>
                  allMonths.map((_, mi) => {
                    const ms2 = (selectedYear - 2024) * 12 + mi;
                    const s = (ms2 * item.code.charCodeAt(0) * 3) % 9;
                    const base = item.priority;
                    const mp: Priority = base === 'high' ? (s < 3 ? 'amber' : 'high') : base === 'amber' ? (s < 2 ? 'high' : s < 5 ? 'amber' : 'low') : (s < 2 ? 'amber' : 'low');
                    return mp === 'high' ? 3 : mp === 'amber' ? 2 : 1;
                  });
                const W = 337, H = 205, padL = 34, padR = 8, padT = 10, padB = 22;
                const cW = W - padL - padR, cH = H - padT - padB;
                const xP = (i: number) => padL + (i / (allMonths.length - 1)) * cW;
                const yP = (v: number) => padT + cH - ((v - 1) / 2) * cH;
                const toPath = (vals: number[]) => vals.map((v, i) => `${i === 0 ? 'M' : 'L'} ${xP(i).toFixed(1)} ${yP(v).toFixed(1)}`).join(' ');
                return (
                  <div className="bg-white rounded-[12px] shadow-md flex flex-col shrink-0 overflow-hidden border border-gray-200 mt-3">
                    <p className="text-gray-800 font-bold text-[11px] text-center pt-2 pb-0.5 px-2 leading-tight">{trendTitle} — {selectedYear}</p>
                    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} className="shrink-0" style={{ display: 'block', margin: '0 auto' }}>
                      {[1,2,3].map(v => <line key={v} x1={padL} x2={padL+cW} y1={yP(v)} y2={yP(v)} stroke="rgba(0,0,0,0.08)" strokeWidth="1" strokeDasharray="4 3" />)}
                      {['Low','Mid','High'].map((l, i) => <text key={l} x={padL-4} y={yP(i+1)+3} textAnchor="end" fill="rgba(0,0,0,0.4)" fontSize="8">{l}</text>)}
                      {allMonths.map((m, i) => i % 2 === 0 && <text key={m} x={xP(i)} y={H-4} textAnchor="middle" fill="rgba(0,0,0,0.4)" fontSize="8">{m}</text>)}
                      <line x1={xP(selectedMonth-1)} x2={xP(selectedMonth-1)} y1={padT} y2={padT+cH} stroke="rgba(0,0,200,0.3)" strokeWidth="1.5" strokeDasharray="3 2" />
                      {itemsToShow.map((item, idx) => {
                        const vals = getMonthVals(item);
                        const color = palette[idx % palette.length];
                        return (
                          <g key={item.code}>
                            <path d={toPath(vals)} stroke={color} strokeWidth="3" strokeOpacity="0.15" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                            <path d={toPath(vals)} stroke={color} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                            {vals.map((v, i) => i === selectedMonth - 1 && <circle key={i} cx={xP(i)} cy={yP(v)} r="4" fill={color} stroke="white" strokeWidth="1.5" />)}
                          </g>
                        );
                      })}
                    </svg>
                    <div className="px-3 overflow-y-auto shrink-0" style={{ maxHeight: 90 }}>
                      <div className="flex flex-wrap gap-x-3 gap-y-1">
                        {itemsToShow.map((item, idx) => (
                          <div key={item.code} className="flex items-center gap-1">
                            <div className="rounded-full shrink-0" style={{ width: 7, height: 7, backgroundColor: palette[idx % palette.length] }} />
                            <span className="text-gray-600 text-[8px]">{item.name}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })()}
            </div>

            {/* Right area: flex layout — row 1 = 3 donuts, row 2 = 3 progress cards */}
            <div style={{ flex: 3, minWidth: 0, minHeight: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
              {/* Row 1: 3 donut cards */}
              {(() => {
                const C_STOP  = '#EC1B23';
                const C_MOVE  = '#005F02';
                const C_IN    = '#2845D6';
                const C_OUT   = '#EC1B23';
                const C_VULN  = '#005F02';
                const C_NVULN = '#F97A00';
                const D = 110;

                const stopPct = Math.min(100, Math.max(0, metrics.movingTimeStopPercent));
                const movePct = 100 - stopPct;
                const mtR = D*0.37, mtSW = D*0.14;
                const mtCx = D/2, mtCy = D/2, mtCirc = 2*Math.PI*mtR;
                const stopDash = (stopPct/100)*mtCirc;
                const moveDash = (movePct/100)*mtCirc;

                const DetailBtn = ({ mainColor, lightBg, borderColor, onClick }: { mainColor: string; lightBg: string; borderColor: string; onClick?: () => void }) => (
                  <button
                    type="button"
                    onClick={onClick}
                    className="flex items-center gap-1 text-[10px] font-semibold px-2 py-1 rounded-[6px] transition-all"
                    style={{ backgroundColor: lightBg, color: mainColor, border: `1px solid ${borderColor}` }}
                    onMouseEnter={e => { e.currentTarget.style.backgroundColor = mainColor; e.currentTarget.style.color = 'white'; }}
                    onMouseLeave={e => { e.currentTarget.style.backgroundColor = lightBg; e.currentTarget.style.color = mainColor; }}
                  >
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                      <rect x="1" y="1" width="3" height="3" rx="0.5" fill="currentColor"/>
                      <rect x="6" y="1" width="3" height="3" rx="0.5" fill="currentColor"/>
                      <rect x="1" y="6" width="3" height="3" rx="0.5" fill="currentColor"/>
                      <rect x="6" y="6" width="3" height="3" rx="0.5" fill="currentColor"/>
                    </svg>
                    Detail
                  </button>
                );

                const mtW = (
                  <div
                    key="mt"
                    className="bg-white rounded-[12px] shadow-md flex flex-col flex-1 min-w-0"
                    style={{ minHeight: 320, transition: 'box-shadow 0.2s, transform 0.15s' }}
                    onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.boxShadow = '0 8px 24px rgba(0,95,2,0.22)'; (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-2px)'; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.boxShadow = ''; (e.currentTarget as HTMLDivElement).style.transform = ''; }}
                  >
            <div className="px-4 pt-4 pb-2 border-b border-gray-100 shrink-0 flex items-center justify-between">
              <p className="font-bold text-[13px] text-gray-800">Moving Time</p>
              <DetailBtn mainColor="#005F02" lightBg="#ECFDF5" borderColor="#86efac" />
            </div>
            {/* Donut — flex-1 fills space so card matches row height, donut centered */}
            <div className="flex-1 flex justify-center items-center min-h-0 pt-2">
              <div className="relative shrink-0" style={{ width: D, height: D }}>
                <svg width={D} height={D} viewBox={`0 0 ${D} ${D}`}>
                  <circle cx={mtCx} cy={mtCy} r={mtR} fill="none" stroke="#F0F0F0" strokeWidth={mtSW}/>
                  <circle cx={mtCx} cy={mtCy} r={mtR} fill="none" stroke={C_STOP} strokeWidth={mtSW}
                    strokeDasharray={`${stopDash} ${mtCirc-stopDash}`} strokeLinecap="round"
                    transform={`rotate(-90 ${mtCx} ${mtCy})`}/>
                  <circle cx={mtCx} cy={mtCy} r={mtR} fill="none" stroke={C_MOVE} strokeWidth={mtSW}
                    strokeDasharray={`${moveDash} ${mtCirc-moveDash}`} strokeLinecap="round"
                    transform={`rotate(${-90+stopPct*3.6} ${mtCx} ${mtCy})`}/>
                  <text x={mtCx} y={mtCy-5} textAnchor="middle" fontSize="7" fill="#9CA3AF">Moving</text>
                  <text x={mtCx} y={mtCy+6} textAnchor="middle" fontSize="13" fontWeight="800" fill={C_MOVE}>{movePct}%</text>
                  <text x={mtCx} y={mtCy+17} textAnchor="middle" fontSize="7" fill="#9CA3AF">Stop {stopPct}%</text>
                </svg>
              </div>
            </div>
            {/* Legend — fixed bottom section */}
            <div className="mx-4 pt-3 pb-4 border-t border-gray-100 flex justify-around shrink-0">
              <div className="flex items-center gap-2">
                <div className="rounded-full w-2.5 h-2.5 shrink-0" style={{backgroundColor:C_STOP}}/>
                <div>
                  <p className="text-[8px] text-gray-400 leading-none mb-0.5">Stop</p>
                  <p className="text-[15px] font-extrabold leading-none" style={{color:C_STOP}}>{stopPct}%</p>
                </div>
              </div>
              <div className="w-px bg-gray-100"/>
              <div className="flex items-center gap-2">
                <div className="rounded-full w-2.5 h-2.5 shrink-0" style={{backgroundColor:C_MOVE}}/>
                <div>
                  <p className="text-[8px] text-gray-400 leading-none mb-0.5">Moving</p>
                  <p className="text-[15px] font-extrabold leading-none" style={{color:C_MOVE}}>{movePct}%</p>
                </div>
              </div>
            </div>
          </div>
        );

        // ── Moving Distance & Coverage ──
        const totalRoute = metrics.inRoute + metrics.outOfRoute;
        const inRoutePercent = totalRoute > 0 ? (metrics.inRoute/totalRoute)*100 : 50;
        const totalArea = metrics.vulnerableArea + metrics.nonVulnerableArea;
        const vulnPercent = totalArea > 0 ? (metrics.vulnerableArea/totalArea)*100 : 50;
        const pctIn    = Math.round(inRoutePercent);
        const pctOut   = 100 - pctIn;
        const pctVuln  = Math.round(vulnPercent);
        const pctNVuln = 100 - pctVuln;

        // Dual-ring same outer radius as MT
        const oCX = D/2, oCY = D/2;
        const oR = D*0.37, oSW = D*0.14;
        const iR = D*0.20, iSW = D*0.09;
        const dGap = 3;
        const midAng = (s: number, sw: number) => s+sw/2;
        const lXY = (cx: number, cy: number, r: number, deg: number) => {
          const rad = (deg-90)*Math.PI/180;
          return { x: cx+r*Math.cos(rad), y: cy+r*Math.sin(rad) };
        };
        const inS = dGap/2,     inSw  = Math.max(0,(pctIn/100)*360-dGap);
        const outS = inS+inSw+dGap, outSw = Math.max(0,(pctOut/100)*360-dGap);
        const vS = dGap/2,      vSw   = Math.max(0,(pctVuln/100)*360-dGap);
        const nvS = vS+vSw+dGap,    nvSw  = Math.max(0,(pctNVuln/100)*360-dGap);
        const inLP  = lXY(oCX,oCY,oR,midAng(inS,inSw));
        const outLP = lXY(oCX,oCY,oR,midAng(outS,outSw));
        const vLP   = lXY(oCX,oCY,iR,midAng(vS,vSw));
        const nvLP  = lXY(oCX,oCY,iR,midAng(nvS,nvSw));

                const mdW = (
                  <div
                    key="md"
                    className="bg-white rounded-[12px] shadow-md flex flex-col flex-1 min-w-0"
                    style={{ minHeight: 320, transition: 'box-shadow 0.2s, transform 0.15s' }}
                    onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.boxShadow = '0 8px 24px rgba(40,69,214,0.22)'; (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-2px)'; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.boxShadow = ''; (e.currentTarget as HTMLDivElement).style.transform = ''; }}
                  >
            <div className="px-4 pt-4 pb-2 border-b border-gray-100 shrink-0 flex items-center justify-between">
              <p className="font-bold text-[13px] text-gray-800">Distance & Coverage</p>
              <DetailBtn mainColor="#2845D6" lightBg="#EBF1FC" borderColor="#c7d7ff" />
            </div>
            {/* Donut — same pt-5 as MT */}
            <div className="flex justify-center pt-5 shrink-0" onMouseLeave={()=>setHoveredSegment(null)}>
              <div className="relative" style={{ width: D, height: D }}>
                <svg width={D} height={D} viewBox={`0 0 ${D} ${D}`}>
                  <circle cx={oCX} cy={oCY} r={oR} stroke="#F0F0F0" strokeWidth={oSW} fill="none"/>
                  <path d={arcPath(oCX,oCY,oR,inS,inS+inSw)} stroke={C_IN} strokeWidth={oSW} fill="none" strokeLinecap="butt"
                    onMouseEnter={()=>setHoveredSegment('in')} style={{cursor:'pointer',opacity:hoveredSegment&&hoveredSegment!=='in'?0.3:1}}/>
                  <path d={arcPath(oCX,oCY,oR,outS,outS+outSw)} stroke={C_OUT} strokeWidth={oSW} fill="none" strokeLinecap="butt"
                    onMouseEnter={()=>setHoveredSegment('out')} style={{cursor:'pointer',opacity:hoveredSegment&&hoveredSegment!=='out'?0.3:1}}/>
                  <circle cx={oCX} cy={oCY} r={iR} stroke="#F0F0F0" strokeWidth={iSW} fill="none"/>
                  <path d={arcPath(oCX,oCY,iR,vS,vS+vSw)} stroke={C_VULN} strokeWidth={iSW} fill="none" strokeLinecap="butt"
                    onMouseEnter={()=>setHoveredSegment('vuln')} style={{cursor:'pointer',opacity:hoveredSegment&&hoveredSegment!=='vuln'?0.3:1}}/>
                  <path d={arcPath(oCX,oCY,iR,nvS,nvS+nvSw)} stroke={C_NVULN} strokeWidth={iSW} fill="none" strokeLinecap="butt"
                    onMouseEnter={()=>setHoveredSegment('nvuln')} style={{cursor:'pointer',opacity:hoveredSegment&&hoveredSegment!=='nvuln'?0.3:1}}/>
                  {inSw>5  && <text x={inLP.x}  y={inLP.y}  textAnchor="middle" dominantBaseline="middle" fontSize="9" fontWeight="bold" fill="white" stroke="rgba(0,0,0,0.35)" strokeWidth="2" paintOrder="stroke">{pctIn}%</text>}
                  {outSw>5 && <text x={outLP.x} y={outLP.y} textAnchor="middle" dominantBaseline="middle" fontSize="9" fontWeight="bold" fill="white" stroke="rgba(0,0,0,0.35)" strokeWidth="2" paintOrder="stroke">{pctOut}%</text>}
                  {vSw>8   && <text x={vLP.x}   y={vLP.y}   textAnchor="middle" dominantBaseline="middle" fontSize="8" fontWeight="bold" fill="white" stroke="rgba(0,0,0,0.35)" strokeWidth="2" paintOrder="stroke">{pctVuln}%</text>}
                  {nvSw>8  && <text x={nvLP.x}  y={nvLP.y}  textAnchor="middle" dominantBaseline="middle" fontSize="8" fontWeight="bold" fill="white" stroke="rgba(0,0,0,0.35)" strokeWidth="2" paintOrder="stroke">{pctNVuln}%</text>}
                </svg>
              </div>
            </div>
            {/* Legend: 2 groups with divider — same mt-5 as MT */}
            <div className="mx-3 mt-4 pt-3 border-t border-gray-100 flex flex-col gap-2 shrink-0">
              <div className="rounded-[7px] px-2.5 py-2" style={{backgroundColor:'#EFF6FF'}}>
                <p className="text-[7px] font-bold uppercase tracking-wider mb-1.5" style={{color:'#60A5FA'}}>Route</p>
                {[
                  {color:C_IN,  label:'In Route',    val:`${metrics.inRoute} km`,    pct:pctIn,   seg:'in'},
                  {color:C_OUT, label:'Out of Route', val:`${metrics.outOfRoute} km`, pct:pctOut,  seg:'out'},
                ].map(s=>(
                  <div key={s.label} className="flex items-center gap-1.5 py-1 cursor-pointer"
                    onMouseEnter={()=>setHoveredSegment(s.seg)} onMouseLeave={()=>setHoveredSegment(null)}>
                    <div className="rounded-full shrink-0 w-2 h-2" style={{backgroundColor:s.color}}/>
                    <span className="text-[9px] text-gray-600 flex-1">{s.label}</span>
                    <span className="text-[10px] font-extrabold" style={{color:s.color}}>{s.pct}%</span>
                    <span className="text-[8px] text-gray-400 ml-1 w-10 text-right">{s.val}</span>
                  </div>
                ))}
              </div>
              <div className="rounded-[7px] px-2.5 py-2" style={{backgroundColor:'#F0FDF4'}}>
                <p className="text-[7px] font-bold uppercase tracking-wider mb-1.5" style={{color:'#4ADE80'}}>Area Coverage</p>
                {[
                  {color:C_VULN,  label:'Vulnerable Area',    val:`${metrics.vulnerableArea}x`,    pct:pctVuln,  seg:'vuln'},
                  {color:C_NVULN, label:'Non Vuln Area',      val:`${metrics.nonVulnerableArea}x`, pct:pctNVuln, seg:'nvuln'},
                ].map(s=>(
                  <div key={s.label} className="flex items-center gap-1.5 py-1 cursor-pointer"
                    onMouseEnter={()=>setHoveredSegment(s.seg)} onMouseLeave={()=>setHoveredSegment(null)}>
                    <div className="rounded-full shrink-0 w-2 h-2" style={{backgroundColor:s.color}}/>
                    <span className="text-[9px] text-gray-600 flex-1">{s.label}</span>
                    <span className="text-[10px] font-extrabold" style={{color:s.color}}>{s.pct}%</span>
                    <span className="text-[8px] text-gray-400 ml-1 w-7 text-right">{s.val}</span>
                  </div>
                ))}
              </div>
              <div className="rounded-[7px] px-2.5 py-1.5 flex items-center justify-between gap-2" style={{backgroundColor:'#FEF3C7'}}>
                <span className="text-[7px] font-bold uppercase tracking-wider" style={{color:'#D97706'}}>Km Actual / Baseline</span>
                <span className="text-[11px] font-bold tabular-nums text-gray-700">{metrics.inRoute + metrics.outOfRoute} km</span>
                <span className="text-[10px] text-gray-400">/</span>
                <span className="text-[11px] font-bold tabular-nums text-gray-700">{Math.round((metrics.inRoute + metrics.outOfRoute) * 100 / (metrics.kmActualVsBaseline || 1))} km</span>
                <span className="text-[11px] font-extrabold tabular-nums shrink-0" style={{color: metrics.kmActualVsBaseline >= 90 ? '#059669' : metrics.kmActualVsBaseline >= 70 ? '#D97706' : '#DC2626'}}>{metrics.kmActualVsBaseline}%</span>
              </div>
            </div>
          </div>
        );

        // ── Reports ──
        const rItems = [
          {label:'Patrol Reported', value:metrics.patrolReported, color:'#005F02'},
          {label:'Unit Breakdown',  value:metrics.unitBreakdown,  color:'#F97A00'},
          {label:'GPS Breakdown',   value:metrics.gpsBreakdown,   color:'#2845D6'},
          {label:'Unreported',      value:metrics.unreported,     color:'#EC1B23'},
        ];
        const total4 = rItems.reduce((s,r)=>s+r.value,0)||1;
        // Same outer radius as MT
        const RCX = D/2, RCY = D/2, RR = D*0.37, RSW = D*0.14;
        let rCursor = 0;
        const rGap = 3;
        const rSegs = rItems.map(item => {
          const sweep = Math.max(0,(item.value/total4)*360-rGap);
          const start = rCursor+rGap/2;
          rCursor += (item.value/total4)*360;
          const mid = start+sweep/2;
          const rad = (mid-90)*Math.PI/180;
          const lpos = {x:RCX+RR*Math.cos(rad), y:RCY+RR*Math.sin(rad)};
          return {...item, sweep, start, lpos, pct:Math.round((item.value/total4)*100)};
        });

                const rpW = (
                  <div
                    key="rp"
                    className="bg-white rounded-[12px] shadow-md flex flex-col flex-1 min-w-0"
                    style={{ minHeight: 320, transition: 'box-shadow 0.2s, transform 0.15s' }}
                    onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.boxShadow = '0 8px 24px rgba(40,69,214,0.22)'; (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-2px)'; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.boxShadow = ''; (e.currentTarget as HTMLDivElement).style.transform = ''; }}
                  >
            <div className="px-4 pt-4 pb-2 border-b border-gray-100 shrink-0 flex items-center justify-between">
              <p className="font-bold text-[13px] text-gray-800">Reports</p>
              <DetailBtn mainColor="#2845D6" lightBg="#EBF1FC" borderColor="#c7d7ff" />
            </div>
            {/* Donut — flex-1 fills space so card matches row height, donut centered */}
            <div className="flex-1 flex justify-center items-center min-h-0 pt-2">
              <div className="relative shrink-0" style={{ width: D, height: D }}>
                <svg width={D} height={D} viewBox={`0 0 ${D} ${D}`}>
                  <circle cx={RCX} cy={RCY} r={RR} stroke="#F0F0F0" strokeWidth={RSW} fill="none"/>
                  {rSegs.map(seg=>(
                    <g key={seg.label}>
                      <path d={arcPath(RCX,RCY,RR,seg.start,seg.start+seg.sweep)}
                        stroke={seg.color} strokeWidth={RSW} fill="none" strokeLinecap="butt"/>
                      {seg.sweep>5 && <text x={seg.lpos.x} y={seg.lpos.y} textAnchor="middle" dominantBaseline="middle"
                        fontSize="9" fontWeight="bold" fill="white" stroke="rgba(0,0,0,0.35)" strokeWidth="2" paintOrder="stroke">{seg.pct}%</text>}
                    </g>
                  ))}
                </svg>
              </div>
            </div>
            {/* Legend — 4 rows */}
            <div className="mx-4 pt-3 pb-4 border-t border-gray-100 flex flex-col gap-1 shrink-0">
              {rSegs.map(seg=>(
                <div key={seg.label} className="flex items-center gap-2 px-2 py-1.5 rounded-[6px] hover:bg-gray-50">
                  <div className="rounded-full shrink-0 w-2.5 h-2.5" style={{backgroundColor:seg.color}}/>
                  <span className="text-[9px] text-gray-600 flex-1">{seg.label}</span>
                  <span className="text-[10px] font-bold" style={{color:seg.color}}>{seg.pct}%</span>
                </div>
              ))}
            </div>
          </div>
        );

                // ── Bottom 3 ──
                const botItems = [
                  {key:'km', label:'Komentar Manager', sub:'Reports Commented',   pct:metrics.managerCommentPercent, count:metrics.managerCommentCount, color:'#0d34c0'},
                  {key:'th', label:'Theft Report',      sub:'Approved by Manager', pct:metrics.theftReportPercent,   count:metrics.theftReportCount,    color:'#00c230'},
                  {key:'pr', label:'Profiling',          sub:'Completion Rate',     pct:metrics.profilingPercent,     count:null,                         color:'#F97A00'},
                ];

                return (
                  <>
                    <div className="flex gap-3" style={{ flexShrink: 0 }}>
                      {mtW}{mdW}{rpW}
                    </div>
                    <div className="flex gap-3 flex-1 min-h-0">
                      {botItems.map((bw,i)=>{
                        const bD = 130;
                        const dr = bD*0.36, dsw = bD*0.12, dcx = bD/2, dcy = bD/2;
                        const dcirc = 2*Math.PI*dr;
                        const ddash = (bw.pct/100)*dcirc;
                        const isProfilingCard = bw.key === 'pr';
                        const hoverShadow = bw.key === 'km' ? '0 8px 24px rgba(13,52,192,0.22)' : bw.key === 'th' ? '0 8px 24px rgba(0,194,48,0.22)' : '0 8px 24px rgba(249,122,0,0.25)';
                        return (
                          <div key={bw.key}
                            onClick={isProfilingCard ? () => setActivePage('profiling') : undefined}
                            className="bg-white rounded-[12px] shadow-md flex flex-col items-center justify-between flex-1 min-w-0"
                            style={{ cursor: isProfilingCard ? 'pointer' : 'default', transition: 'box-shadow 0.2s, transform 0.15s' }}
                            onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.boxShadow = hoverShadow; (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-2px)'; }}
                            onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.boxShadow = ''; (e.currentTarget as HTMLDivElement).style.transform = ''; }}>
                  <div className="w-full px-4 py-3 border-b border-gray-100 shrink-0">
                    <p className="font-bold text-[13px] text-gray-800 text-center">{bw.label}</p>
                  </div>
                  <div className="relative flex-1 flex items-center justify-center">
                    <div style={{width:bD, height:bD, position:'relative'}}>
                      <svg width={bD} height={bD} viewBox={`0 0 ${bD} ${bD}`}>
                        <circle cx={dcx} cy={dcy} r={dr} fill="none" stroke="#F0F0F0" strokeWidth={dsw}/>
                        <circle cx={dcx} cy={dcy} r={dr} fill="none" stroke={bw.color} strokeWidth={dsw}
                          strokeDasharray={`${ddash} ${dcirc-ddash}`} strokeLinecap="round"
                          transform={`rotate(-90 ${dcx} ${dcy})`}/>
                      </svg>
                      <div style={{position:'absolute',inset:0,display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center'}}>
                        <span style={{fontSize:22,fontWeight:800,color:bw.color,lineHeight:1}}>{bw.pct}%</span>
                        {bw.count && <span style={{fontSize:9,color:'#9CA3AF',marginTop:4}}>{bw.count}</span>}
                      </div>
                    </div>
                  </div>
                  <div className="w-full px-4 py-2.5 border-t border-gray-100 shrink-0 flex items-center justify-between gap-2">
                    <p className="text-[10px] font-medium text-gray-500">{bw.sub}</p>
                    {bw.key === 'km' && <DetailBtn mainColor="#0d34c0" lightBg="#EFF6FF" borderColor="#93C5FD" />}
                    {bw.key === 'th' && <DetailBtn mainColor="#00c230" lightBg="#ECFDF5" borderColor="#86efac" />}
                    {bw.key === 'pr' && <DetailBtn mainColor="#F97A00" lightBg="#FFF7ED" borderColor="#fdba74" onClick={() => setActivePage('profiling')} />}
                  </div>
                </div>
              );
            })}
                    </div>
          </>
        );
      })()}
            </div>
          </div>
        </div>
      )}

      {/* ── FULL SIDEBAR OVERLAY ── */}
      {(() => {
        const sidebarBg = '#2D5BE3'; // matching the blue from screenshot
        const navSections = [
          {
            group: 'DASBOR',
            items: [
              { id: 'overview',   icon: (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/>
                  <rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>
                </svg>), label: 'Ringkasan', badge: null },
              { id: 'analytics',  icon: (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/>
                  <line x1="6" y1="20" x2="6" y2="14"/><line x1="2" y1="20" x2="22" y2="20"/>
                </svg>), label: 'Analitik', badge: null },
              { id: 'utilization', icon: (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
                </svg>), label: 'Utilisasi', badge: null },
              { id: 'profiling',  icon: (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/>
                </svg>), label: 'Profiling', badge: 'BARU' },
            ]
          },
          {
            group: 'INPUT',
            items: [
              { id: 'scheduler', icon: (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/>
                  <line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
                </svg>), label: 'Penjadwalan', badge: null },
              { id: 'upload', icon: (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                  <polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>
                </svg>), label: 'Unggah Basemap Petrol', badge: null },
              { id: 'vulnerable', icon: (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
                  <line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>
                </svg>), label: 'Area Rawan', badge: null },
            ]
          },
          {
            group: 'INFORMASI KENDARAAN',
            items: [
              { id: 'vehicle', icon: (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 17H3a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v9a2 2 0 0 1-2 2h-3"/>
                  <circle cx="7.5" cy="17.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/>
                </svg>), label: 'Patroli & GPS Kendaraan', badge: null },
            ]
          },
          {
            group: 'LAPORAN',
            items: [
              { id: 'outstanding', icon: (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                  <polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/>
                  <line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/>
                </svg>), label: 'Laporan Tertunda', badge: '3' },
              { id: 'notification', icon: (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
                  <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
                </svg>), label: 'Notifikasi Mendesak', badge: '1' },
            ]
          },
        ];

        return (
          <div className="absolute top-0 left-0 flex flex-col" style={{ width: 213, top: 0, bottom: 0, minHeight: '100%', zIndex: 10, background: 'transparent' }}>
            {/* Logo header */}
            <div className="flex items-center gap-2 px-4 py-4" style={{ height: 75, borderBottom: '1px solid rgba(255,255,255,0.12)' }}>
              <img src={imgImage258} alt="SmartTrack" style={{ width: 38, height: 38, objectFit: 'contain' }} />
              <span style={{ fontSize: 18, fontWeight: 800, color: 'white', letterSpacing: '-0.3px' }}>
                <span style={{ color: '#EC1B23' }}>Smart</span>Track
              </span>
            </div>
            {/* Nav content */}
            <div className="flex flex-col px-3 pt-4 pb-6 gap-0.5" style={{ flex: 1 }}>
              {navSections.map((section) => (
                <div key={section.group} className="mb-1">
                  <p className="text-[9px] font-bold uppercase tracking-widest px-2 mb-2"
                    style={{ color: 'rgba(255,255,255,0.5)', letterSpacing: '0.12em' }}>
                    {section.group}
                  </p>
                  {section.items.map(item => {
                    const isProfileActive = item.id === 'profiling' && activePage === 'profiling';
                    const isOverviewActive = item.id === 'overview' && activePage === 'overview';
                    const isActive = isProfileActive || isOverviewActive;
                    const isClickable = item.id === 'profiling' || item.id === 'overview';
                    return (
                      <div
                        key={item.id}
                        onClick={() => {
                          if (item.id === 'profiling') setActivePage('profiling');
                          if (item.id === 'overview') setActivePage('overview');
                        }}
                        className="w-full flex items-center gap-3 px-3 py-2.5 rounded-[8px] mb-0.5"
                        style={{
                          backgroundColor: isActive ? 'rgba(255,255,255,0.22)' : 'transparent',
                          borderLeft: isActive ? '3px solid white' : '3px solid transparent',
                          cursor: isClickable ? 'pointer' : 'default',
                        }}
                      >
                        <span style={{ color: isActive ? 'white' : 'rgba(255,255,255,0.85)', display:'flex', alignItems:'center' }}>
                          {item.icon}
                        </span>
                        <span className="flex-1 font-semibold" style={{ fontSize: 13, color: isActive ? 'white' : 'rgba(255,255,255,0.85)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                          {item.label}
                        </span>
                        {item.badge && (
                          <span className="shrink-0 flex items-center justify-center rounded-full text-white font-bold"
                            style={{
                              fontSize: 10,
                              minWidth: item.badge === 'NEW' ? 'auto' : 20,
                              height: item.badge === 'NEW' ? 'auto' : 20,
                              padding: item.badge === 'NEW' ? '2px 7px' : '0',
                              backgroundColor: item.badge === 'NEW' ? '#F97A00' : '#EC1B23',
                              borderRadius: item.badge === 'NEW' ? 20 : '50%',
                            }}>
                            {item.badge}
                          </span>
                        )}
                      </div>
                    );
                  })}
                  <div className="mx-2 mt-2 mb-2" style={{ height: 1, backgroundColor: 'rgba(255,255,255,0.12)' }} />
                </div>
              ))}
              {/* Footer */}
              <div className="mt-auto pt-4 px-2">
                <p className="text-[9px]" style={{ color: 'rgba(255,255,255,0.35)' }}>@2025 - OPTR</p>
              </div>
            </div>
          </div>
        );
      })()}

      {/* ── PROFILING PAGE ── */}
      {activePage === 'profiling' && (() => {

        // ── FILTERING LOGIC (same as Overview) ──────────────────────────────
        // Metrics: berdasarkan dropdown filter + activeLevel
        let profMetrics = hierarchicalData[0].metrics;
        if (selectedEstate) {
          hierarchicalData.forEach(p => p.regions.forEach(r => {
            const e = r.estates.find(e => e.code === selectedEstate);
            if (e) profMetrics = e.metrics;
          }));
        } else if (selectedRegion) {
          hierarchicalData.forEach(p => {
            const r = p.regions.find(r => r.code === selectedRegion);
            if (r) profMetrics = { ...r.metrics, movingTimePercent: r.metrics.movingTimePercent || (100 - r.metrics.movingTimeStopPercent), kmActualVsBaseline: r.metrics.kmActualVsBaseline || 85, areaCoveragePercent: r.metrics.areaCoveragePercent || 87, disiplinUpload: r.metrics.disiplinUpload || 80 };
          });
        } else if (selectedPSM) {
          const psm = hierarchicalData.find(p => p.code === selectedPSM);
          if (psm) profMetrics = psm.metrics;
        } else {
          // No filter — use already-computed metrics average from getCurrentData
          profMetrics = metrics;
        }
        const selMetrics = applyMonthlyVariation(profMetrics);

        // Display list (left panel): always show ALL items — selection highlights, never hides
        let profDisplayItems: { code: string; name: string; priority: Priority }[] = [];
        if (activeLevel === 'PSM') {
          profDisplayItems = hierarchicalData.map(p => ({ code: p.code, name: p.name, priority: p.priority }));
        } else if (activeLevel === 'Region') {
          if (selectedPSM) {
            const psm = hierarchicalData.find(p => p.code === selectedPSM);
            profDisplayItems = psm ? psm.regions.map(r => ({ code: r.code, name: r.name, priority: r.priority })) : [];
          } else {
            hierarchicalData.forEach(p => p.regions.forEach(r => profDisplayItems.push({ code: r.code, name: r.name, priority: r.priority })));
          }
        } else {
          if (selectedRegion) {
            const psm = hierarchicalData.find(p => p.regions.some(r => r.code === selectedRegion));
            const region = psm?.regions.find(r => r.code === selectedRegion);
            profDisplayItems = region ? region.estates.map(e => ({ code: e.code, name: e.name, priority: e.priority })) : [];
          } else if (selectedPSM) {
            const psm = hierarchicalData.find(p => p.code === selectedPSM);
            psm?.regions.forEach(r => r.estates.forEach(e => profDisplayItems.push({ code: e.code, name: e.name, priority: e.priority })));
          } else {
            hierarchicalData.forEach(p => p.regions.forEach(r => r.estates.forEach(e => profDisplayItems.push({ code: e.code, name: e.name, priority: e.priority }))));
          }
        }
        profDisplayItems = profDisplayItems.map(item => ({ ...item, priority: getMonthlyPriority(item.priority, item.code) }));
        const sortedProfItems = [...profDisplayItems].sort((a, b) => ({ high: 0, amber: 1, low: 2 }[a.priority] - { high: 0, amber: 1, low: 2 }[b.priority]));
        // Priority counts based on selection
        const high  = selectedPSM && activeLevel==='PSM' ? (profDisplayItems.find(x=>x.code===selectedPSM)?.priority==='high'?1:0)
          : selectedRegion && activeLevel==='Region' ? (profDisplayItems.find(x=>x.code===selectedRegion)?.priority==='high'?1:0)
          : selectedEstate && activeLevel==='Estate' ? (profDisplayItems.find(x=>x.code===selectedEstate)?.priority==='high'?1:0)
          : profDisplayItems.filter(p => p.priority === 'high').length;
        const amber = selectedPSM && activeLevel==='PSM' ? (profDisplayItems.find(x=>x.code===selectedPSM)?.priority==='amber'?1:0)
          : selectedRegion && activeLevel==='Region' ? (profDisplayItems.find(x=>x.code===selectedRegion)?.priority==='amber'?1:0)
          : selectedEstate && activeLevel==='Estate' ? (profDisplayItems.find(x=>x.code===selectedEstate)?.priority==='amber'?1:0)
          : profDisplayItems.filter(p => p.priority === 'amber').length;
        const low   = selectedPSM && activeLevel==='PSM' ? (profDisplayItems.find(x=>x.code===selectedPSM)?.priority==='low'?1:0)
          : selectedRegion && activeLevel==='Region' ? (profDisplayItems.find(x=>x.code===selectedRegion)?.priority==='low'?1:0)
          : selectedEstate && activeLevel==='Estate' ? (profDisplayItems.find(x=>x.code===selectedEstate)?.priority==='low'?1:0)
          : profDisplayItems.filter(p => p.priority === 'low').length;

        // ── BAR CHART (Profiling Overview) akan diisi setelah mpRows, basicInfraPct, techItems ──
        const categories = ['Man Power', 'Basic Infra', 'Tech Infra'];
        const yMax = 100;

        // ── BASIC INFRA PROGRESS BAR (4 categories; totals from detail logic) ──
        const basicInfraLabels = ['Kendaraan', 'Pos Jaga', 'Parit Pengamanan', 'Portal'];
        // Build BI data same as Basic Infra detail page, filter by selected PSM/Region/Estate, aggregate
        const profBiData = hierarchicalData.map(psm => ({
          ...psm,
          regions: psm.regions.map(region => ({
            ...region,
            estates: region.estates.map(estate => {
              const p = estate.priority;
              const kpMRKeb=2, kpMRAkt=p==='high'?1:p==='amber'?2:2, kpMRPed=2;
              const kpMDKeb=1, kpMDAkt=p==='high'?0:p==='amber'?1:1, kpMDPed=1;
              const pjUKeb=1,  pjUAkt=p==='high'?0:1,  pjAPed=1, pjAKeb=2,  pjAAkt=p==='high'?1:2;
              const pjPKeb=2,  pjPAkt=p==='high'?1:p==='amber'?2:2;
              const pjFKeb=1,  pjFAkt=p==='high'?0:1;
              const pjEKeb=3,  pjEAkt=p==='high'?2:p==='amber'?3:3;
              const pjBKeb=1,  pjBAkt=p==='high'?0:1;
              const ppP6Keb=5,  ppP6Akt=p==='high'?3:p==='amber'?4:5;
              const ppP4Keb=8,  ppP4Akt=p==='high'?5:p==='amber'?7:8;
              const ppP2Keb=10, ppP2Akt=p==='high'?6:p==='amber'?9:10;
              const porKeb=3, porAkt=p==='high'?2:p==='amber'?3:3;
              return {
                ...estate,
                bi: {
                  kpMR: { kebutuhan: kpMRKeb, pedoman: kpMRPed, aktual: kpMRAkt },
                  kpMD: { kebutuhan: kpMDKeb, pedoman: kpMDPed, aktual: kpMDAkt },
                  pjU:  { kebutuhan: pjUKeb,  aktual: pjUAkt },
                  pjA:  { kebutuhan: pjAKeb,  pedoman: pjAPed, aktual: pjAAkt },
                  pjP:  { kebutuhan: pjPKeb,  aktual: pjPAkt },
                  pjF:  { kebutuhan: pjFKeb,  aktual: pjFAkt },
                  pjE:  { kebutuhan: pjEKeb,  aktual: pjEAkt },
                  pjB:  { kebutuhan: pjBKeb,  aktual: pjBAkt },
                  ppP6: { kebutuhan: ppP6Keb, aktual: ppP6Akt },
                  ppP4: { kebutuhan: ppP4Keb, aktual: ppP4Akt },
                  ppP2: { kebutuhan: ppP2Keb, aktual: ppP2Akt },
                  por:  { kebutuhan: porKeb,  aktual: porAkt },
                }
              };
            })
          }))
        }));
        const profAllBIRows: { psmCode: string; regionCode: string; estateCode: string; bi: typeof profBiData[0]['regions'][0]['estates'][0]['bi'] }[] = [];
        profBiData.forEach(psm => psm.regions.forEach(region => region.estates.forEach(estate => {
          profAllBIRows.push({ psmCode: psm.code, regionCode: region.code, estateCode: estate.code, bi: estate.bi });
        })));
        const profFilteredBIRows = profAllBIRows.filter(r => {
          if (selectedEstate) return r.estateCode === selectedEstate;
          if (selectedRegion) return r.regionCode === selectedRegion;
          if (selectedPSM)    return r.psmCode === selectedPSM;
          return true;
        });
        const profTotKP = {
          mrK: profFilteredBIRows.reduce((s, r) => s + r.bi.kpMR.kebutuhan, 0),
          mrA: profFilteredBIRows.reduce((s, r) => s + r.bi.kpMR.aktual, 0),
          mdK: profFilteredBIRows.reduce((s, r) => s + r.bi.kpMD.kebutuhan, 0),
          mdA: profFilteredBIRows.reduce((s, r) => s + r.bi.kpMD.aktual, 0),
        };
        const profTotPJ = {
          uK: profFilteredBIRows.reduce((s, r) => s + r.bi.pjU.kebutuhan, 0),
          uA: profFilteredBIRows.reduce((s, r) => s + r.bi.pjU.aktual, 0),
          aK: profFilteredBIRows.reduce((s, r) => s + r.bi.pjA.kebutuhan, 0),
          aA: profFilteredBIRows.reduce((s, r) => s + r.bi.pjA.aktual, 0),
          pK: profFilteredBIRows.reduce((s, r) => s + r.bi.pjP.kebutuhan, 0),
          pA: profFilteredBIRows.reduce((s, r) => s + r.bi.pjP.aktual, 0),
          fK: profFilteredBIRows.reduce((s, r) => s + r.bi.pjF.kebutuhan, 0),
          fA: profFilteredBIRows.reduce((s, r) => s + r.bi.pjF.aktual, 0),
          eK: profFilteredBIRows.reduce((s, r) => s + r.bi.pjE.kebutuhan, 0),
          eA: profFilteredBIRows.reduce((s, r) => s + r.bi.pjE.aktual, 0),
          bK: profFilteredBIRows.reduce((s, r) => s + r.bi.pjB.kebutuhan, 0),
          bA: profFilteredBIRows.reduce((s, r) => s + r.bi.pjB.aktual, 0),
        };
        const profTotPP = {
          p6K: profFilteredBIRows.reduce((s, r) => s + r.bi.ppP6.kebutuhan, 0),
          p6A: profFilteredBIRows.reduce((s, r) => s + r.bi.ppP6.aktual, 0),
          p4K: profFilteredBIRows.reduce((s, r) => s + r.bi.ppP4.kebutuhan, 0),
          p4A: profFilteredBIRows.reduce((s, r) => s + r.bi.ppP4.aktual, 0),
          p2K: profFilteredBIRows.reduce((s, r) => s + r.bi.ppP2.kebutuhan, 0),
          p2A: profFilteredBIRows.reduce((s, r) => s + r.bi.ppP2.aktual, 0),
        };
        const profTotPor = { k: profFilteredBIRows.reduce((s, r) => s + r.bi.por.kebutuhan, 0), a: profFilteredBIRows.reduce((s, r) => s + r.bi.por.aktual, 0) };
        const profBICatTotals = [
          { label: basicInfraLabels[0], k: profTotKP.mrK + profTotKP.mdK, a: profTotKP.mrA + profTotKP.mdA },
          { label: basicInfraLabels[1], k: profTotPJ.uK + profTotPJ.aK + profTotPJ.pK + profTotPJ.fK + profTotPJ.eK + profTotPJ.bK, a: profTotPJ.uA + profTotPJ.aA + profTotPJ.pA + profTotPJ.fA + profTotPJ.eA + profTotPJ.bA },
          { label: basicInfraLabels[2], k: profTotPP.p6K + profTotPP.p4K + profTotPP.p2K, a: profTotPP.p6A + profTotPP.p4A + profTotPP.p2A },
          { label: basicInfraLabels[3], k: profTotPor.k, a: profTotPor.a },
        ];
        const basicInfraPct = profBICatTotals.map(c => c.k === 0 ? 100 : Math.min(100, Math.round((c.a / c.k) * 100)));

        // ── TECH INFRA DATA: kumulatif sama seperti halaman Detail (dari tiData + filter) ──
        const profTiData = hierarchicalData.map(psm => ({
          ...psm,
          regions: psm.regions.map(region => ({
            ...region,
            estates: region.estates.map(estate => {
              const p = estate.priority;
              const cctvKeb = 4, cctvAkt = p === 'high' ? 2 : p === 'amber' ? 3 : 4;
              const droneKeb = 1, droneAkt = p === 'high' ? 0 : 1;
              return { ...estate, ti: { cctv: { kebutuhan: cctvKeb, aktual: cctvAkt }, drone: { kebutuhan: droneKeb, aktual: droneAkt } } };
            })
          }))
        }));
        const profFiltered = profTiData.flatMap(p => p.regions.flatMap(r => r.estates.map(e => ({ ...e, psmCode: p.code, regionCode: r.code }))))
          .filter(e => {
            if (selectedEstate) return e.code === selectedEstate;
            if (selectedRegion) return e.regionCode === selectedRegion;
            if (selectedPSM) return e.psmCode === selectedPSM;
            return true;
          });
        const profTotCCTV = profFiltered.reduce((s, e) => ({ k: s.k + (e.ti?.cctv?.kebutuhan ?? 0), a: s.a + (e.ti?.cctv?.aktual ?? 0) }), { k: 0, a: 0 });
        const profTotDrone = profFiltered.reduce((s, e) => ({ k: s.k + (e.ti?.drone?.kebutuhan ?? 0), a: s.a + (e.ti?.drone?.aktual ?? 0) }), { k: 0, a: 0 });
        const techItems = [
          { label: 'CCTV',  kebutuhan: profTotCCTV.k,  actual: profTotCCTV.a },
          { label: 'Drone Security', kebutuhan: profTotDrone.k, actual: profTotDrone.a },
        ].map(t => ({
          ...t,
          actualPct: t.kebutuhan > 0 ? Math.min(100, Math.round((t.actual / t.kebutuhan) * 100)) : 0,
        }));

        // ── MAN POWER DATA (Profiling card) — diselaraskan dengan halaman Detail ──
        // Bangun data Man Power sama seperti di halaman Detail, lalu agregasi sesuai filter PSM/Region/Estate.
        const profMpData = hierarchicalData.map(psm => ({
          ...psm,
          regions: psm.regions.map(region => {
            const secoregRegion = { kebutuhan: 1, pedoman: 1, aktual: 1 }; // 1 per region
            return {
              ...region,
              secoreg: secoregRegion,
              estates: region.estates.map(estate => {
                const prio = estate.priority;
                const aKan = prio === 'high' ? 0 : 1; // Kanitpam: 1 per estate, aktual 0 or 1
                const aOrg = prio === 'high' ? 14 : prio === 'amber' ? 16 : 18;
                const aBMK = prio === 'high' ? 2 : prio === 'amber' ? 1 : 1;
                const aBUJP = prio === 'high' ? 1 : prio === 'amber' ? 1 : 1;
                return {
                  ...estate,
                  mp: {
                    secoreg: secoregRegion,
                    kanitpam: { kebutuhan: 1, pedoman: 1, aktual: aKan },
                    satpam: { kebutuhan: 20, pedoman: 18, aktualOrganik: aOrg, aktualBMK: aBMK, aktualBUJP: aBUJP, totalAktual: aOrg + aBMK + aBUJP },
                  }
                };
              })
            };
          })
        }));
        const profAllMPRows = profMpData.flatMap(psm =>
          psm.regions.flatMap(region =>
            region.estates.map(estate => ({
              psmCode: psm.code,
              regionCode: region.code,
              estateCode: estate.code,
              mp: {
                secoreg: region.secoreg,
                kanitpam: estate.mp.kanitpam,
                satpam: estate.mp.satpam,
              },
            }))
          )
        );
        const profFilteredMPRows = profAllMPRows.filter(r => {
          if (selectedEstate) return r.estateCode === selectedEstate;
          if (selectedRegion) return r.regionCode === selectedRegion;
          if (selectedPSM)    return r.psmCode === selectedPSM;
          return true;
        });
        const profGetMp = (row: typeof profAllMPRows[number]) => {
          const p = manPowerPatches[row.estateCode];
          const rp = manPowerRegionPatches[row.regionCode];
          return {
            secoreg:  { ...row.mp.secoreg,  ...rp?.secoreg },
            kanitpam: { ...row.mp.kanitpam, ...p?.kanitpam },
            satpam:   { ...row.mp.satpam,   ...p?.satpam },
          };
        };
        // Totals: sama rumus dengan halaman Detail
        const profTotSec = { k: 0, p: 0, a: 0 };
        const profSeenRegion = new Set<string>();
        profFilteredMPRows.forEach(r => {
          if (!profSeenRegion.has(r.regionCode)) {
            profSeenRegion.add(r.regionCode);
            const mp = profGetMp(r);
            profTotSec.k += mp.secoreg.kebutuhan;
            profTotSec.p += mp.secoreg.pedoman;
            profTotSec.a += mp.secoreg.aktual;
          }
        });
        const profTotKan = profFilteredMPRows.reduce((acc, r) => {
          const mp = profGetMp(r);
          return {
            k: acc.k + mp.kanitpam.kebutuhan,
            p: acc.p + mp.kanitpam.pedoman,
            a: acc.a + mp.kanitpam.aktual,
          };
        }, { k: 0, p: 0, a: 0 });
        const profTotSat = profFilteredMPRows.reduce((acc, r) => {
          const mp = profGetMp(r);
          return {
            k: acc.k + mp.satpam.kebutuhan,
            p: acc.p + mp.satpam.pedoman,
            total: acc.total + mp.satpam.totalAktual,
          };
        }, { k: 0, p: 0, total: 0 });
        const mpRows = [
          {
            label: 'Secoreg',
            kebutuhan: profTotSec.k,
            pedoman: profTotSec.p,
            actual: `${profTotSec.a}/${profTotSec.k}`,
            aPct: profTotSec.k === 0 ? 100 : Math.round((profTotSec.a / profTotSec.k) * 100),
          },
          {
            label: 'Kanitpam',
            kebutuhan: profTotKan.k,
            pedoman: profTotKan.p,
            actual: `${profTotKan.a}/${profTotKan.k}`,
            aPct: profTotKan.k === 0 ? 100 : Math.round((profTotKan.a / profTotKan.k) * 100),
          },
          {
            label: 'Satpam',
            kebutuhan: profTotSat.k,
            pedoman: profTotSat.p,
            actual: `${profTotSat.total}/${profTotSat.k}`,
            aPct: profTotSat.k === 0 ? 100 : Math.round((profTotSat.total / profTotSat.k) * 100),
          },
        ];

        // ── Profiling Overview bar: % = rata-rata sub-item (hanya sub-item dengan kebutuhan > 0) ──
        const mpPcts = mpRows.filter(r => r.kebutuhan > 0).map(r => r.aPct);
        const overviewPctMP = mpPcts.length === 0 ? 0 : Math.round(mpPcts.reduce((s, p) => s + p, 0) / mpPcts.length);
        const biPcts = profBICatTotals.map((c, i) => ({ pct: basicInfraPct[i], k: c.k })).filter(x => x.k > 0).map(x => x.pct);
        const overviewPctBI = biPcts.length === 0 ? 0 : Math.round(biPcts.reduce((s, p) => s + p, 0) / biPcts.length);
        const tiPcts = techItems.filter(t => t.kebutuhan > 0).map(t => t.actualPct);
        const overviewPctTI = tiPcts.length === 0 ? 0 : Math.round(tiPcts.reduce((s, p) => s + p, 0) / tiPcts.length);
        const actualPct = [overviewPctMP, overviewPctBI, overviewPctTI];
        const totalMPK = profTotSec.k + profTotKan.k + profTotSat.k;
        const totalMPA = profTotSec.a + profTotKan.a + profTotSat.total;
        const totalBIK = profBICatTotals.reduce((s, c) => s + c.k, 0);
        const totalBIA = profBICatTotals.reduce((s, c) => s + c.a, 0);
        const totalTIK = profTotCCTV.k + profTotDrone.k;
        const totalTIA = profTotCCTV.a + profTotDrone.a;
        const kebutuhanRaw = [totalMPK, totalBIK, totalTIK];
        const actualRaw = [totalMPA, totalBIA, totalTIA];

        const PL = 213, PT = 75;

        return (
          <div className="absolute flex flex-col" style={{ left: PL, right: 0, top: 0, bottom: 0, backgroundColor: '#f8f9fc', zIndex: 5, overflow: 'hidden' }}>
            {/* ── HEADER: Ringkasan button, filters, Welcome & profile ── */}
            <div className="bg-white border-b border-gray-200 shrink-0 flex items-center px-4 gap-4" style={{ minHeight: 56, height: 56 }}>
              {/* Back to Ringkasan */}
              <button
                onClick={() => setActivePage('overview')}
                className="flex items-center gap-2 h-[36px] pl-2.5 pr-3 rounded-lg text-white text-[12px] font-medium transition-colors hover:opacity-90 active:opacity-95"
                style={{ backgroundColor: '#2845D6', boxShadow: '0 1px 2px rgba(0,0,0,0.06)' }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
                Ringkasan
              </button>
              {/* Filter dropdowns */}
              <div className="flex items-center gap-2">
                {[
                  { value: selectedPSM, placeholder: 'ALL PSM',
                    options: psmOptions.map(p => ({ code: p.code, name: p.name })),
                    onChange: (v: string) => { setSelectedPSM(v); setSelectedRegion(''); setSelectedEstate(''); setActiveLevel('PSM'); } },
                  { value: selectedRegion, placeholder: 'ALL REGION',
                    options: regionOptions.map(r => ({ code: r.code, name: r.name })),
                    onChange: (v: string) => {
                      setSelectedRegion(v); setSelectedEstate(''); setActiveLevel('Region');
                      if (v && !selectedPSM) { const p = hierarchicalData.find(p => p.regions.some(r => r.code === v)); if (p) setSelectedPSM(p.code); }
                    }},
                  { value: selectedEstate, placeholder: 'ALL ESTATE',
                    options: estateOptions.map(e => ({ code: e.code, name: e.name })),
                    onChange: (v: string) => {
                      setSelectedEstate(v); setActiveLevel('Estate');
                      if (v) hierarchicalData.forEach(p => p.regions.forEach(r => { if (r.estates.some(e => e.code === v)) { if (!selectedPSM) setSelectedPSM(p.code); if (!selectedRegion) setSelectedRegion(r.code); }}));
                    }},
                ].map(dd => (
                  <div key={dd.placeholder} className="relative">
                    <select
                      value={dd.value}
                      onChange={e => dd.onChange(e.target.value)}
                      className="h-[36px] pl-3 pr-8 rounded-lg border border-gray-200 bg-white text-[12px] text-gray-700 font-medium appearance-none cursor-pointer hover:border-[#2845D6] focus:outline-none focus:ring-2 focus:ring-[#2845D6]/20 focus:border-[#2845D6] min-w-[140px]"
                    >
                      <option value="">{dd.placeholder}</option>
                      {dd.options.map(o => <option key={o.code} value={o.code}>{o.name}</option>)}
                    </select>
                    <span className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6"/></svg>
                    </span>
                  </div>
                ))}
              </div>
              {/* Year & Month */}
              <div className="flex items-center gap-2">
                <select value={selectedYear} onChange={e => setSelectedYear(Number(e.target.value))}
                  className="h-[36px] pl-2.5 pr-7 rounded-lg border border-gray-200 bg-white text-[12px] text-gray-700 appearance-none cursor-pointer hover:border-[#2845D6] focus:outline-none focus:ring-2 focus:ring-[#2845D6]/20" style={{ width: 76 }}>
                  {years.map(y => <option key={y} value={y}>{y}</option>)}
                </select>
                <select value={selectedMonth} onChange={e => setSelectedMonth(Number(e.target.value))}
                  className="h-[36px] pl-2.5 pr-7 rounded-lg border border-gray-200 bg-white text-[12px] text-gray-700 appearance-none cursor-pointer hover:border-[#2845D6] focus:outline-none focus:ring-2 focus:ring-[#2845D6]/20" style={{ width: 64 }}>
                  {monthNames.map((m, i) => <option key={m} value={i+1}>{m}</option>)}
                </select>
              </div>
              <div className="flex-1" />
              {/* Welcome & profile */}
              <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
                <span className="text-[13px] text-gray-600 font-medium">
                  Welcome, <span className="text-gray-900">{selectedEstate || selectedRegion || selectedPSM || 'Dashboard'}</span>
                </span>
                <button type="button" className="w-9 h-9 rounded-full bg-[#2845D6] flex items-center justify-center text-white shadow-sm hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-[#2845D6]/40" title="Profile">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                </button>
              </div>
            </div>

            <div className="flex gap-3 p-4 flex-1 min-h-0 overflow-hidden" style={{ alignItems: 'stretch' }}>

              {/* ── LEFT PANEL ── */}
              <div className="flex flex-col rounded-[16px] p-4 gap-3"
                style={{ flex: '1', border: '2px solid #3B6FE8', backgroundColor: '#EBF1FC', flexShrink: 0, minWidth: 0, overflow: 'hidden' }}>
                <div className="flex gap-2">
                  {(['PSM','Region','Estate'] as FilterLevel[]).map(lvl => (
                    <button key={lvl} onClick={() => handleLevelChange(lvl)}
                      className="flex-1 py-2.5 rounded-[10px] text-[13px] font-semibold shadow"
                      style={{ backgroundColor: activeLevel === lvl ? '#2845D6' : '#9CA3AF', color: 'white' }}>
                      {lvl}
                    </button>
                  ))}
                </div>
                <div className="flex gap-2">
                  {[
                    { label: 'Prioritas Tinggi', count: high,  color: '#EC1B23' },
                    { label: 'Sedang',          count: amber, color: '#F97A00' },
                    { label: 'Prioritas Rendah',   count: low,   color: '#005F02' },
                  ].map(b => (
                    <div key={b.label} className="flex-1 rounded-[10px] text-white text-center py-3 px-1 shadow border border-white"
                      style={{ backgroundColor: b.color }}>
                      <p className="text-[10px] font-medium leading-tight opacity-90">{b.label}</p>
                      <p className="text-[20px] font-extrabold leading-tight">{b.count}</p>
                    </div>
                  ))}
                </div>
                <div className="flex flex-col gap-2" style={{ flex: 1, minHeight: 0, overflowY: 'auto', paddingRight: 4, scrollbarWidth: 'thin', scrollbarColor: '#3B6FE8 #EBF1FC' }}>
                  {sortedProfItems.map(p => {
                    const isSelected = activeLevel === 'PSM' ? selectedPSM === p.code
                      : activeLevel === 'Region' ? selectedRegion === p.code
                      : selectedEstate === p.code;
                    const hasSelection = activeLevel === 'PSM' ? !!selectedPSM
                      : activeLevel === 'Region' ? !!selectedRegion
                      : !!selectedEstate;
                    const isDimmed = hasSelection && !isSelected;
                    return (
                      <button key={p.code}
                        onClick={() => {
                          if (activeLevel === 'PSM') { setSelectedPSM(isSelected ? '' : p.code); setSelectedRegion(''); setSelectedEstate(''); }
                          else if (activeLevel === 'Region') { setSelectedRegion(isSelected ? '' : p.code); setSelectedEstate(''); if (!isSelected) { const psm = hierarchicalData.find(ps => ps.regions.some(r => r.code === p.code)); if (psm) setSelectedPSM(psm.code); } }
                          else { setSelectedEstate(isSelected ? '' : p.code); if (!isSelected) { hierarchicalData.forEach(ps => ps.regions.forEach(r => { if (r.estates.some(e => e.code === p.code)) { setSelectedPSM(ps.code); setSelectedRegion(r.code); } })); } }
                        }}
                        className="w-full relative rounded-[10px] overflow-hidden shadow-sm"
                        style={{
                          outline: 'none',
                          border: isSelected ? '2px solid #2845D6' : '2px solid transparent',
                          flexShrink: 0, height: 44,
                          opacity: isDimmed ? 0.42 : 1,
                          transition: 'opacity 0.15s, border 0.15s',
                        }}>
                        <div className="absolute inset-0 rounded-[8px]"
                          style={{ backgroundColor: isSelected ? '#EBF1FC' : 'white' }} />
                        <div className="absolute left-0 top-0 h-full w-[44px] rounded-l-[8px]"
                          style={{ backgroundColor: getPriorityColor(p.priority) }} />
                        <span className="absolute inset-0 flex items-center justify-center text-[13px] font-semibold"
                          style={{ color: isSelected ? '#2845D6' : '#1f2937' }}>
                          {p.name}
                        </span>
                        {isSelected && (
                          <div className="absolute right-2 top-1/2 -translate-y-1/2">
                            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                              <circle cx="7" cy="7" r="7" fill="#2845D6"/>
                              <path d="M4 7l2 2 4-4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* ── RIGHT: two columns — left 2/3+1/3 (Overview, Tech), right 1/2+1/2 (Man Power, Basic) ── */}
              <div style={{ flex: '3', minWidth: 0, minHeight: 0, display: 'flex', gap: 12 }}>
                {/* Left column: Profiling Overview 2/3, Tech Infra 1/3 */}
                <div style={{ flex: 2, minWidth: 0, minHeight: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
                {/* PROFILING OVERVIEW — 2/3 height */}
                <div className="bg-white rounded-[12px] flex flex-col relative"
                  style={{ flex: 2, minWidth: 0, minHeight: 0, boxShadow: '0 4px 20px rgba(40,69,214,0.13)', border: '2px solid #c7d7ff' }}>
                  <div className="flex items-center justify-center pt-4 pb-2 border-b border-gray-100 shrink-0">
                    <p className="font-bold text-[16px] text-gray-800">Profiling Overview</p>
                  </div>
                    <div className="flex-1 min-h-0 px-4 pt-3 pb-1 relative" style={{ minHeight: 120 }} onMouseLeave={() => setHoveredBar(null)}>
                      <svg width="100%" height="100%" viewBox="0 0 340 210" preserveAspectRatio="xMidYMid meet" style={{ overflow: 'visible', display: 'block' }}>
                        {/* Y grid — dynamic scale based on maxBarPct */}
                        {[0, 25, 50, 75, 100].map(v => {
                          const yScale = 165 / yMax;
                          const y = 175 - v * yScale;
                          return (
                            <g key={v}>
                              <line x1="38" x2="326" y1={y} y2={y}
                                stroke={v === 100 ? "#FCA5A5" : "#f0f0f0"}
                                strokeWidth={v === 100 ? "1.5" : "1"}
                                strokeDasharray={v === 100 ? "6 3" : ""}/>
                              <text x="33" y={y + 3} textAnchor="end" fontSize="9" fill="#9CA3AF">{v}%</text>
                            </g>
                          );
                        })}
                        <line x1="38" x2="326" y1="175" y2="175" stroke="#e5e7eb" strokeWidth="1.5"/>

                        {categories.map((cat, i) => {
                          const yScale = 165 / yMax;
                          const bw = 46, grpW = 94, x0 = 52 + i * grpW;
                          const ah = actualPct[i] * yScale;
                          const kh = 100 * yScale;
                          const required = kebutuhanRaw[i];
                          const actual = actualRaw[i];
                          const pct = actualPct[i];
                          const isHov = hoveredBar === i;
                          return (
                            <g key={cat}>
                              <rect x={x0-4} y={8} width={bw+12} height={167} fill="transparent"
                                onMouseEnter={() => setHoveredBar(i)} style={{ cursor: 'pointer' }}/>
                              {isHov && <rect x={x0-4} y={10} width={bw+12} height={165} rx="6" fill="rgba(219,234,254,0.4)"/>}
                              {/* Kebutuhan = dashed line at 100% */}
                              <line x1={x0-4} x2={x0+bw+8} y1={175-kh} y2={175-kh}
                                stroke="#EC1B23" strokeWidth="1.5" strokeDasharray="5 3" opacity="0.8"/>
                              {/* Aktual bar — centered */}
                              <rect x={x0} y={175-ah} width={bw} height={ah} fill={isHov?"#1a32a8":"#2845D6"} rx="4"/>
                              {/* Percentage label inside/above bar */}
                              {ah >= 22 ? (
                                <text x={x0+bw/2} y={175-ah/2+3} textAnchor="middle" fontSize="11" fill="white" fontWeight="700">{pct}%</text>
                              ) : (
                                <text x={x0+bw/2} y={175-ah-6} textAnchor="middle" fontSize="10" fill="#2845D6" fontWeight="700">{pct}%</text>
                              )}
                              <text x={x0+bw/2} y="192" textAnchor="middle" fontSize="10" fill="#374151" fontWeight="600">{cat}</text>
                            </g>
                          );
                        })}
                      </svg>

                      {/* Profiling Overview hover tooltip — Aktual, Kebutuhan, Pencapaian */}
                      {hoveredBar !== null && hoveredBar < categories.length && (
                        <div className="absolute rounded-[10px] shadow-xl pointer-events-none z-20"
                          style={{ top: 10, left: `${6 + hoveredBar * 33}%`,
                            backgroundColor: 'white', border: '1.5px solid #c7d7ff', padding: '10px 14px', minWidth: 168 }}>
                          <p className="font-bold text-[12px] text-gray-800 mb-2 pb-1.5 border-b border-gray-100">{categories[hoveredBar]}</p>
                          <div className="flex justify-between items-center mb-1.5">
                            <span className="text-[10px] text-gray-500">Aktual</span>
                            <span className="text-[11px] font-semibold text-gray-900">
                              {actualRaw[hoveredBar].toLocaleString()}
                            </span>
                          </div>
                          <div className="flex justify-between items-center mb-1.5">
                            <span className="text-[10px] text-gray-500">Kebutuhan</span>
                            <span className="text-[11px] font-semibold text-red-500">
                              {kebutuhanRaw[hoveredBar].toLocaleString()}
                            </span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-[10px] text-gray-500">Pencapaian</span>
                            <span className="text-[11px] font-bold" style={{color:'#2845D6'}}>
                              {actualPct[hoveredBar]}%
                            </span>
                          </div>
                        </div>
                      )}
                    </div>
                    <div className="flex gap-4 justify-center pb-3 pt-1">
                      <div className="flex items-center gap-1.5"><svg width="18" height="7"><line x1="0" y1="3.5" x2="18" y2="3.5" stroke="#EC1B23" strokeWidth="1.5" strokeDasharray="4 2"/></svg><span className="text-[10px] text-gray-500">Kebutuhan</span></div>
                      <div className="flex items-center gap-1.5"><div className="w-3.5 h-3 rounded-sm" style={{backgroundColor:'#2845D6'}}/><span className="text-[10px] text-gray-500">Aktual</span></div>
                    </div>
                  </div>

                {/* TECH INFRASTRUCTURE — 1/3 height */}
                <div className="bg-white rounded-[12px] shadow flex flex-col" style={{ flex: 1, minHeight: 0 }}>
                  <div className="px-4 pt-3 pb-2 border-b border-gray-100 flex items-center justify-between">
                    <p className="font-bold text-[14px] text-gray-800">Tech Infrastructure</p>
                    <button
                      onClick={() => setActivePage('techinfra')}
                      className="flex items-center gap-1 text-[10px] font-semibold px-2 py-1 rounded-[6px] transition-all"
                      style={{ backgroundColor: '#ECFDF5', color: '#005F02', border: '1px solid #86efac' }}
                      onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.backgroundColor = '#005F02'; (e.currentTarget as HTMLButtonElement).style.color = 'white'; }}
                      onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.backgroundColor = '#ECFDF5'; (e.currentTarget as HTMLButtonElement).style.color = '#005F02'; }}>
                      <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                        <rect x="1" y="1" width="3" height="3" rx="0.5" fill="currentColor"/>
                        <rect x="6" y="1" width="3" height="3" rx="0.5" fill="currentColor"/>
                        <rect x="1" y="6" width="3" height="3" rx="0.5" fill="currentColor"/>
                        <rect x="6" y="6" width="3" height="3" rx="0.5" fill="currentColor"/>
                      </svg>
                      Detail
                    </button>
                  </div>
                  <div className="px-2 pt-2 pb-1 relative flex-1 min-h-0 flex items-center justify-center" onMouseLeave={() => setHoveredBar(null)}>
                    <svg width="100%" viewBox="0 0 560 100" preserveAspectRatio="xMidYMid meet" style={{ overflow: 'visible' }}>
                      <defs>
                        {/* Flat colors, no 3D gradient */}
                      </defs>
                      {techItems.map((item, i) => {
                        const cx = 140 + i * 280;
                        const cy = 50;
                        const r = 44;
                        const actual = Math.min(100, item.actualPct);
                        const isH = hoveredBar === (10 + i);
                        const gaugeColor = actual > 80 ? '#22c55e' : actual >= 60 ? '#d97706' : '#dc2626';
                        const numSegments = 36;
                        const segAngle = Math.PI / numSegments;
                        const strokeW = 12;
                        const needleLen = r - strokeW * 0.6;
                        const needleAngle = Math.PI + (actual / 100) * Math.PI;
                        const needleX = cx + needleLen * Math.cos(needleAngle);
                        const needleY = cy + needleLen * Math.sin(needleAngle);
                        const angleNorm = Math.atan2(needleY - cy, needleX - cx);
                        const back = 6;
                        const hw = 4;
                        const backX = needleX - back * Math.cos(angleNorm);
                        const backY = needleY - back * Math.sin(angleNorm);
                        const perpX = -Math.sin(angleNorm) * hw;
                        const perpY = Math.cos(angleNorm) * hw;
                        const leftX = backX + perpX;
                        const leftY = backY + perpY;
                        const rightX = backX - perpX;
                        const rightY = backY - perpY;
                        const needlePath = `M ${cx} ${cy} L ${needleX} ${needleY} L ${leftX} ${leftY} L ${rightX} ${rightY} Z`;
                        return (
                          <g key={item.label} onMouseEnter={() => setHoveredBar(10 + i)} style={{ cursor: 'pointer' }}>
                            {Array.from({ length: numSegments }).map((_, segIdx) => {
                              const startA = Math.PI + segIdx * segAngle;
                              const endA = Math.PI + (segIdx + 1) * segAngle;
                              const filled = (segIdx + 0.5) / numSegments <= actual / 100;
                              const x1 = cx + r * Math.cos(startA);
                              const y1 = cy + r * Math.sin(startA);
                              const x2 = cx + r * Math.cos(endA);
                              const y2 = cy + r * Math.sin(endA);
                              const pathSeg = `M ${x1} ${y1} A ${r} ${r} 0 0 0 ${x2} ${y2}`;
                              return (
                                <path key={segIdx} d={pathSeg} fill="none"
                                  stroke={filled ? gaugeColor : '#9ca3af'}
                                  strokeWidth={strokeW} strokeLinecap="round"/>
                              );
                            })}
                            <path d={needlePath} fill="#1e293b" stroke="#0f172a" strokeWidth="1"/>
                            <circle cx={cx} cy={cy} r="6" fill="#1e293b" stroke="#0f172a" strokeWidth="1"/>
                            <text x={cx} y={cy + 36} textAnchor="middle" fontSize="13" fontWeight="800" fill={gaugeColor}>{actual}%</text>
                            <text x={cx} y={cy + 48} textAnchor="middle" fontSize="10" fontWeight="700" fill="#374151">{item.label}</text>
                          </g>
                        );
                      })}
                    </svg>
                    {hoveredBar !== null && hoveredBar >= 10 && hoveredBar < 20 && (() => {
                      const idx = hoveredBar - 10;
                      const item = techItems[idx];
                      const isLeft = idx === 0;
                      return (
                        <div className="absolute rounded-[8px] shadow-sm border border-gray-200 pointer-events-none z-20"
                          style={{
                            top: 8,
                            left: isLeft ? '20%' : undefined,
                            right: isLeft ? undefined : '20%',
                            transform: isLeft ? 'translateX(-50%)' : 'translateX(50%)',
                            backgroundColor:'white', padding:'9px 12px', minWidth:148
                          }}>
                          <p className="font-bold text-[12px] text-gray-800 mb-1.5 pb-1.5 border-b border-gray-100">{item.label}</p>
                          <div className="flex justify-between gap-3 mb-1.5">
                            <span className="text-[10px] text-gray-500">Aktual</span>
                            <span className="text-[11px] font-bold" style={{color:'#005F02'}}>{item.actual}</span>
                          </div>
                          <div className="flex justify-between gap-3 mb-1.5">
                            <span className="text-[10px] text-gray-500">Kebutuhan</span>
                            <span className="text-[11px] font-semibold text-red-500">{item.kebutuhan}</span>
                          </div>
                          <div className="flex justify-between gap-3">
                            <span className="text-[10px] text-gray-500">Pencapaian</span>
                            <span className="text-[11px] font-bold text-[#2845D6]">{item.actualPct}%</span>
                          </div>
                        </div>
                      );
                    })()}
                  </div>
                  <div className="flex gap-4 justify-center pb-2 pt-1">
                    <div className="flex items-center gap-1"><svg width="16" height="7"><line x1="0" y1="3.5" x2="16" y2="3.5" stroke="#EC1B23" strokeWidth="1.5" strokeDasharray="4 2"/></svg><span className="text-[9px] text-gray-500">Kebutuhan</span></div>
                    <div className="flex items-center gap-1"><div className="w-3 h-2.5 rounded-sm" style={{backgroundColor:'#005F02'}}/><span className="text-[9px] text-gray-500">Aktual</span></div>
                  </div>
                </div>
                </div>

                {/* Right column: Man Power 1/2, Basic Infra 1/2 */}
                <div style={{ flex: 1, minWidth: 0, minHeight: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
                {/* MAN POWER — 1/2 height */}
                <div className="bg-white rounded-[12px] shadow flex flex-col cursor-pointer"
                      style={{ flex: 1, minWidth: 0, minHeight: 0, display: 'flex', flexDirection: 'column' }}
                      onClick={() => setActivePage('manpower')}>
                      <div className="px-4 pt-3 pb-2 border-b border-gray-100 flex items-center justify-between shrink-0">
                        <p className="font-bold text-[14px] text-gray-800">Man Power</p>
                        <button
                          onClick={(e) => { e.stopPropagation(); setActivePage('manpower'); }}
                          className="flex items-center gap-1 text-[10px] font-semibold px-2 py-1 rounded-[6px] transition-all"
                          style={{ backgroundColor: '#EBF1FC', color: '#2845D6', border: '1px solid #c7d7ff' }}
                          onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.backgroundColor = '#2845D6'; (e.currentTarget as HTMLButtonElement).style.color = 'white'; }}
                          onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.backgroundColor = '#EBF1FC'; (e.currentTarget as HTMLButtonElement).style.color = '#2845D6'; }}
                        >
                          <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                            <rect x="1" y="1" width="3" height="3" rx="0.5" fill="currentColor"/>
                            <rect x="6" y="1" width="3" height="3" rx="0.5" fill="currentColor"/>
                            <rect x="1" y="6" width="3" height="3" rx="0.5" fill="currentColor"/>
                            <rect x="6" y="6" width="3" height="3" rx="0.5" fill="currentColor"/>
                          </svg>
                          Detail
                        </button>
                      </div>
                      <div className="flex-1 min-h-0 px-3 pt-2 pb-3 overflow-hidden flex flex-col">
                        <table className="w-full border-collapse table-fixed flex-1 min-h-0" style={{ display: 'flex', flexDirection: 'column' }}>
                          <thead className="shrink-0" style={{ display: 'flex', width: '100%' }}>
                            <tr style={{ display: 'flex', width: '100%', backgroundColor: '#2845D6' }}>
                              <th className="flex-1 text-left text-[10px] text-white font-semibold px-2 py-2 rounded-tl-[6px]" style={{ minWidth: 0 }}>Kategori</th>
                              <th className="flex-1 text-center text-[10px] text-white font-semibold px-1 py-2" style={{ minWidth: 0 }}>% Aktual vs Kebutuhan</th>
                              <th className="flex-1 text-center text-[10px] text-white font-semibold px-1 py-2" style={{ minWidth: 0 }}>Jumlah Aktual vs Kebutuhan</th>
                              <th className="flex-1 text-center text-[10px] text-white font-semibold px-1 py-2 rounded-tr-[6px]" style={{ minWidth: 0 }}>Pedoman</th>
                            </tr>
                          </thead>
                          <tbody className="flex-1 min-h-0" style={{ display: 'flex', flexDirection: 'column' }}>
                            {mpRows.map((row, i) => {
                              const pct = row.aPct;
                              // 100%+ = hijau, 90–99% = orange, di bawah 90% = merah
                              const stylePct = pct >= 100 ? { backgroundColor: '#dcfce7', color: '#166534', border: '1px solid #86efac' } : pct >= 90 ? { backgroundColor: '#fef3c7', color: '#92400e', border: '1px solid #fcd34d' } : { backgroundColor: '#fef2f2', color: '#b91c1c', border: '1px solid #fca5a5' };
                              const cellBox = 'inline-block min-w-[52px] text-center text-[11px] font-bold px-2 py-1 rounded-[6px]';
                              return (
                                <tr key={row.label} className="flex-1 min-h-0" style={{ display: 'flex', alignItems: 'center', backgroundColor: i%2===0?'#fff':'#f9fafb', borderBottom:'1px solid #f3f4f6' }}>
                                  <td className="flex-1 px-2 py-3 text-[12px] font-semibold text-gray-800" style={{ minWidth: 0 }}>{row.label}</td>
                                  <td className="flex-1 px-1 py-3 text-center flex justify-center items-center" style={{ minWidth: 0 }}>
                                    <span className={cellBox} style={stylePct}>{row.aPct}%</span>
                                  </td>
                                  <td className="flex-1 px-1 py-3 text-center flex justify-center items-center" style={{ minWidth: 0 }}>
                                    <span className={cellBox} style={stylePct}>{row.actual}</span>
                                  </td>
                                  <td className="flex-1 px-1 py-3 text-center text-[11px] text-gray-600 flex justify-center items-center" style={{ minWidth: 0 }}>{row.pedoman}</td>
                                </tr>
                              );
                            })}
                          </tbody>
                        </table>
                      </div>
                </div>

                {/* BASIC INFRASTRUCTURE — progress bars (bar height only, container unchanged) */}
                <div className="bg-white rounded-[12px] shadow flex flex-col relative" style={{ flex: 1, minHeight: 0 }}>
                      <div className="px-4 pt-3 pb-1 border-b border-gray-100 flex items-center justify-between shrink-0">
                        <p className="font-bold text-[14px] text-gray-800">Basic Infrastructure</p>
                        <button
                          onClick={() => setActivePage('basicinfra')}
                          className="flex items-center gap-1 text-[10px] font-semibold px-2 py-1 rounded-[6px] transition-all"
                          style={{ backgroundColor: '#EBF1FC', color: '#2845D6', border: '1px solid #c7d7ff' }}
                          onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.backgroundColor = '#2845D6'; (e.currentTarget as HTMLButtonElement).style.color = 'white'; }}
                          onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.backgroundColor = '#EBF1FC'; (e.currentTarget as HTMLButtonElement).style.color = '#2845D6'; }}
                        >
                          <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                            <rect x="1" y="1" width="3" height="3" rx="0.5" fill="currentColor"/>
                            <rect x="6" y="1" width="3" height="3" rx="0.5" fill="currentColor"/>
                            <rect x="1" y="6" width="3" height="3" rx="0.5" fill="currentColor"/>
                            <rect x="6" y="6" width="3" height="3" rx="0.5" fill="currentColor"/>
                          </svg>
                          Detail
                        </button>
                      </div>
                      <div className="flex flex-col flex-1 min-h-0 px-4 py-3 gap-3 justify-center">
                        {basicInfraLabels.map((label, i) => {
                          const pct = basicInfraPct[i];
                          const isGreen = pct > 80;
                          const isOrange = pct >= 60 && pct <= 80;
                          const barBg = isGreen ? 'linear-gradient(90deg, #22c55e 0%, #16a34a 100%)' : isOrange ? 'linear-gradient(90deg, #f59e0b 0%, #d97706 100%)' : 'linear-gradient(90deg, #dc2626 0%, #b91c1c 100%)';
                          const pctColor = isGreen ? '#166534' : isOrange ? '#92400e' : '#b91c1c';
                          return (
                            <div
                              key={label}
                              className="flex flex-col gap-1 min-w-0"
                              onMouseEnter={() => setBasicInfraHover(i)}
                              onMouseLeave={() => setBasicInfraHover(null)}
                            >
                              <div className="flex justify-between items-center">
                                <span className="text-[11px] font-semibold text-gray-700 truncate pr-2">{label}</span>
                                <span className="text-[12px] font-bold shrink-0" style={{ color: pctColor }}>{pct}%</span>
                              </div>
                              <div className="h-5 rounded-full bg-gray-100 overflow-hidden border border-gray-200/80 shadow-inner">
                                <div
                                  className="h-full rounded-full transition-all duration-500 ease-out min-w-[4px]"
                                  style={{ width: `${Math.max(0, pct)}%`, background: barBg, boxShadow: '0 1px 2px rgba(0,0,0,0.1)' }}
                                />
                              </div>
                            </div>
                          );
                        })}
                        <div className="flex gap-3 justify-center pt-1 pb-0">
                          <span className="text-[9px] text-gray-500">Aktual vs Kebutuhan</span>
                        </div>
                        {basicInfraHover !== null && (() => {
                          const idx = basicInfraHover;
                          const pct = basicInfraPct[idx];
                          const cat = profBICatTotals[idx];
                          const top = 40 + idx * 26;
                          return (
                            <div
                              className="absolute rounded-[8px] shadow-sm border border-gray-200 bg-white px-3 py-2 text-[10px] text-gray-700 pointer-events-none"
                              style={{ right: 16, top }}
                            >
                              <p className="font-bold text-[11px] text-gray-800 mb-1 border-b border-gray-100 pb-1">
                                {basicInfraLabels[idx]}
                              </p>
                              <div className="flex justify-between mb-0.5">
                                <span>Aktual</span>
                                <span className="font-semibold text-green-600">{cat.a}</span>
                              </div>
                              <div className="flex justify-between mb-0.5">
                                <span>Kebutuhan</span>
                                <span className="font-semibold text-red-500">{cat.k}</span>
                              </div>
                              <div className="flex justify-between">
                                <span>Pencapaian</span>
                                <span className="font-bold text-[#2845D6]">{pct}%</span>
                              </div>
                            </div>
                          );
                        })()}
                      </div>
                </div>

                </div>
              </div>
            </div>
          </div>
        );
      })()}

      {/* ══════════════════════════════════════════════════════════════
          MAN POWER DETAIL PAGE
      ══════════════════════════════════════════════════════════════ */}
      {activePage === 'manpower' && (() => {
        const PL = 213;

        // Man Power data: Secoreg = 1 per REGION, Kanitpam = 1 per ESTATE, Satpam per estate
        const mpData = hierarchicalData.map(psm => ({
          ...psm,
          regions: psm.regions.map(region => {
            const secoregRegion = { kebutuhan: 1, pedoman: 1, aktual: 1 }; // 1 per region
            return {
              ...region,
              secoreg: secoregRegion,
              estates: region.estates.map(estate => {
                const prio = estate.priority;
                const aKan = prio === 'high' ? 0 : 1; // Kanitpam: 1 per estate, aktual 0 or 1
                const aOrg = prio === 'high' ? 14 : prio === 'amber' ? 16 : 18;
                const aBMK = prio === 'high' ? 2 : prio === 'amber' ? 1 : 1;
                const aBUJP = prio === 'high' ? 1 : prio === 'amber' ? 1 : 1;
                return {
                  ...estate,
                  mp: {
                    secoreg: secoregRegion, // same ref per region (1 per region)
                    kanitpam: { kebutuhan: 1, pedoman: 1, aktual: aKan },
                    satpam: { kebutuhan: 20, pedoman: 18, aktualOrganik: aOrg, aktualBMK: aBMK, aktualBUJP: aBUJP, totalAktual: aOrg + aBMK + aBUJP },
                  }
                };
              })
            };
          })
        }));

        type MPRow = {
          psmName: string; psmCode: string; psmPriority: Priority;
          regionName: string; regionCode: string;
          estateName: string; estateCode: string; priority: Priority;
          mp: {
            secoreg:  { kebutuhan: number; pedoman: number; aktual: number };
            kanitpam: { kebutuhan: number; pedoman: number; aktual: number };
            satpam:   { kebutuhan: number; pedoman: number; aktualOrganik: number; aktualBMK: number; aktualBUJP: number; totalAktual: number };
          };
        };

        const allRows: MPRow[] = [];
        mpData.forEach(psm => psm.regions.forEach(region => region.estates.forEach(estate => {
          allRows.push({ psmName: psm.name, psmCode: psm.code, psmPriority: psm.priority, regionName: region.name, regionCode: region.code, estateName: estate.name, estateCode: estate.code, priority: estate.priority, mp: estate.mp });
        }))); // each row: secoreg from region (1/1/1), kanitpam/satpam from estate

        const filteredRows = allRows.filter(r => {
          if (selectedEstate) return r.estateCode === selectedEstate;
          if (selectedRegion) return r.regionCode === selectedRegion;
          if (selectedPSM)    return r.psmCode === selectedPSM;
          return true;
        });

        type GRow = MPRow & { psmRowspan: number; regionRowspan: number; showPSM: boolean; showRegion: boolean };
        const grouped: GRow[] = filteredRows.map((r, idx, arr) => {
          const showPSM    = idx === 0 || arr[idx-1].psmCode !== r.psmCode;
          const showRegion = idx === 0 || arr[idx-1].regionCode !== r.regionCode || arr[idx-1].psmCode !== r.psmCode;
          const psmRowspan    = showPSM    ? arr.filter(x => x.psmCode === r.psmCode).length : 0;
          const regionRowspan = showRegion ? arr.filter(x => x.regionCode === r.regionCode && x.psmCode === r.psmCode).length : 0;
          return { ...r, psmRowspan, regionRowspan, showPSM, showRegion };
        });

        const getMp = (row: MPRow): MPRow['mp'] => {
          const p = manPowerPatches[row.estateCode];
          const rp = manPowerRegionPatches[row.regionCode];
          return {
            secoreg:  { ...row.mp.secoreg,  ...rp?.secoreg },
            kanitpam: { ...row.mp.kanitpam, ...p?.kanitpam },
            satpam:   { ...row.mp.satpam,   ...p?.satpam },
          };
        };
        const setPatch = (estateCode: string, section: 'secoreg' | 'kanitpam' | 'satpam', field: string, value: number) => {
          setManPowerPatches(prev => ({
            ...prev,
            [estateCode]: {
              ...prev[estateCode],
              [section]: { ...(prev[estateCode]?.[section] as object), [field]: value },
            },
          }));
        };
        const setRegionPatch = (regionCode: string, field: string, value: number) => {
          setManPowerRegionPatches(prev => ({
            ...prev,
            [regionCode]: {
              ...prev[regionCode],
              secoreg: { ...(prev[regionCode]?.secoreg ?? {}), [field]: value },
            },
          }));
        };

        // Summary totals: Secoreg = sum patched secoreg once per region, Kanitpam/Satpam = sum over estates
        const totSec = { k: 0, p: 0, a: 0 };
        const seenRegion = new Set<string>();
        filteredRows.forEach(r => {
          if (!seenRegion.has(r.regionCode)) {
            seenRegion.add(r.regionCode);
            const mp = getMp(r);
            totSec.k += mp.secoreg.kebutuhan;
            totSec.p += mp.secoreg.pedoman;
            totSec.a += mp.secoreg.aktual;
          }
        });
        const totKan = { k: filteredRows.reduce((s,r)=>s+getMp(r).kanitpam.kebutuhan,0), p: filteredRows.reduce((s,r)=>s+getMp(r).kanitpam.pedoman,0), a: filteredRows.reduce((s,r)=>s+getMp(r).kanitpam.aktual,0) };
        const totSat = { k: filteredRows.reduce((s,r)=>s+getMp(r).satpam.kebutuhan,0),   p: filteredRows.reduce((s,r)=>s+getMp(r).satpam.pedoman,0),   org: filteredRows.reduce((s,r)=>s+getMp(r).satpam.aktualOrganik,0), bmk: filteredRows.reduce((s,r)=>s+getMp(r).satpam.aktualBMK,0), bujp: filteredRows.reduce((s,r)=>s+getMp(r).satpam.aktualBUJP,0), total: filteredRows.reduce((s,r)=>s+getMp(r).satpam.totalAktual,0) };

        // Satpam donut — always Aktual (no dropdown)
        const donutData = [{ label: 'Organik', val: totSat.org, color: '#2845D6' }, { label: 'BMK', val: totSat.bmk, color: '#F97A00' }, { label: 'BUJP', val: totSat.bujp, color: '#005F02' }];
        const donutTotal = donutData.reduce((s, d) => s + d.val, 0);

        // Build donut arcs
        const donutArcs = (() => {
          const cx = 80, cy = 80, R = 55, r = 32;
          let angle = -Math.PI / 2;
          return donutData.map(d => {
            const sweep = (d.val / donutTotal) * 2 * Math.PI;
            const x1 = cx + R * Math.cos(angle), y1 = cy + R * Math.sin(angle);
            const x2 = cx + R * Math.cos(angle + sweep), y2 = cy + R * Math.sin(angle + sweep);
            const xi1 = cx + r * Math.cos(angle + sweep), yi1 = cy + r * Math.sin(angle + sweep);
            const xi2 = cx + r * Math.cos(angle), yi2 = cy + r * Math.sin(angle);
            const large = sweep > Math.PI ? 1 : 0;
            const path = `M${x1.toFixed(1)},${y1.toFixed(1)} A${R},${R},0,${large},1,${x2.toFixed(1)},${y2.toFixed(1)} L${xi1.toFixed(1)},${yi1.toFixed(1)} A${r},${r},0,${large},0,${xi2.toFixed(1)},${yi2.toFixed(1)} Z`;
            angle += sweep;
            return { ...d, path, pct: Math.round(d.val / donutTotal * 100) };
          });
        })();

        const badStyle = (ok: boolean) => ok
          ? { color: '#374151', fontWeight: 600 } as const
          : { color: '#EC1B23', border: '1.5px solid #EC1B23', borderRadius: 4, padding: '1px 5px', backgroundColor: '#FEF2F2', fontWeight: 700, display: 'inline-block' } as const;

        return (
          <div className="absolute flex flex-col" style={{ left: PL, right: 0, top: 0, bottom: 0, backgroundColor: '#f8f9fc', zIndex: 5, overflow: 'hidden' }}>
            {/* ── HEADER: same as Profiling — back, title, filters, Welcome & profile (filters kept across pages) ── */}
            <div className="bg-white border-b border-gray-200 shrink-0 flex items-center px-4 gap-4" style={{ minHeight: 56, height: 56 }}>
              <button
                onClick={() => setActivePage('profiling')}
                className="flex items-center gap-2 h-[36px] pl-2.5 pr-3 rounded-lg text-white text-[12px] font-medium transition-colors hover:opacity-90 active:opacity-95"
                style={{ backgroundColor: '#2845D6', boxShadow: '0 1px 2px rgba(0,0,0,0.06)' }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
                Profiling
              </button>
              <span className="text-[15px] font-bold text-gray-800">Detail Man Power</span>
              <div className="flex items-center gap-2">
                {[
                  { value: selectedPSM, placeholder: 'ALL PSM', options: psmOptions.map(p=>({code:p.code,name:p.name})), onChange: (v:string)=>{setSelectedPSM(v);setSelectedRegion('');setSelectedEstate('');setActiveLevel('PSM');} },
                  { value: selectedRegion, placeholder: 'ALL REGION', options: regionOptions.map(r=>({code:r.code,name:r.name})), onChange: (v:string)=>{setSelectedRegion(v);setSelectedEstate('');setActiveLevel('Region');if(v&&!selectedPSM){const p=hierarchicalData.find(pp=>pp.regions.some(rr=>rr.code===v));if(p)setSelectedPSM(p.code);}} },
                  { value: selectedEstate, placeholder: 'ALL ESTATE', options: estateOptions.map(e=>({code:e.code,name:e.name})), onChange: (v:string)=>{setSelectedEstate(v);setActiveLevel('Estate');if(v)hierarchicalData.forEach(p=>p.regions.forEach(r=>{if(r.estates.some(ee=>ee.code===v)){if(!selectedPSM)setSelectedPSM(p.code);if(!selectedRegion)setSelectedRegion(r.code);}}));} },
                ].map(dd => (
                  <div key={dd.placeholder} className="relative">
                    <select value={dd.value} onChange={e=>dd.onChange(e.target.value)} className="h-[36px] pl-3 pr-8 rounded-lg border border-gray-200 bg-white text-[12px] text-gray-700 font-medium appearance-none cursor-pointer hover:border-[#2845D6] focus:outline-none focus:ring-2 focus:ring-[#2845D6]/20 focus:border-[#2845D6] min-w-[140px]">
                      <option value="">{dd.placeholder}</option>
                      {dd.options.map(o=><option key={o.code} value={o.code}>{o.name}</option>)}
                    </select>
                    <span className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6"/></svg>
                    </span>
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-2">
                <select value={selectedYear} onChange={e=>setSelectedYear(Number(e.target.value))} className="h-[36px] pl-2.5 pr-7 rounded-lg border border-gray-200 bg-white text-[12px] text-gray-700 appearance-none cursor-pointer hover:border-[#2845D6] focus:outline-none focus:ring-2 focus:ring-[#2845D6]/20" style={{ width: 76 }}>{years.map(y=><option key={y} value={y}>{y}</option>)}</select>
                <select value={selectedMonth} onChange={e=>setSelectedMonth(Number(e.target.value))} className="h-[36px] pl-2.5 pr-7 rounded-lg border border-gray-200 bg-white text-[12px] text-gray-700 appearance-none cursor-pointer hover:border-[#2845D6] focus:outline-none focus:ring-2 focus:ring-[#2845D6]/20" style={{ width: 64 }}>{monthNames.map((m,i)=><option key={m} value={i+1}>{m}</option>)}</select>
              </div>
              <div className="flex-1" />
              <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
                <span className="text-[13px] text-gray-600 font-medium">Welcome, <span className="text-gray-900">{selectedEstate || selectedRegion || selectedPSM || 'Dashboard'}</span></span>
                <button type="button" className="w-9 h-9 rounded-full bg-[#2845D6] flex items-center justify-center text-white shadow-sm hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-[#2845D6]/40" title="Profile">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                </button>
              </div>
            </div>

            {/* ── CONTENT AREA ── */}
            <div className="p-4 flex flex-col gap-4 flex-1 min-h-0 overflow-y-auto">
              {/* TOP WIDGETS ROW: 3 cards — shrink-0 so table never overlaps on scroll */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 w-full shrink-0" style={{ minHeight: 220 }}>
                {/* 1. Man Power Summary Table */}
                <div className="bg-white rounded-[14px] shadow-md flex flex-col min-w-0">
                  <div className="px-5 pt-4 pb-2 border-b border-gray-100">
                    <p className="font-bold text-[15px] text-gray-800">Man Power</p>
                  </div>
                  <div className="px-4 pt-3 pb-4 flex-1">
                    <table className="w-full border-collapse">
                      <thead>
                        <tr style={{ backgroundColor: '#2845D6' }}>
                          <th className="text-left text-[11px] text-white font-semibold px-3 py-2 rounded-tl-[6px]">Kategori</th>
                          <th className="text-center text-[11px] text-white font-semibold px-2 py-2">% Aktual vs Kebutuhan</th>
                          <th className="text-center text-[11px] text-white font-semibold px-2 py-2">Jumlah Aktual vs Kebutuhan</th>
                          <th className="text-center text-[11px] text-white font-semibold px-2 py-2 rounded-tr-[6px]">Pedoman</th>
                        </tr>
                      </thead>
                      <tbody>
                        {[
                          { label: 'Secoreg',  pct: Math.round(totSec.a/totSec.k*100),  aktual: `${totSec.a}/${totSec.k}`,  pedoman: totSec.p },
                          { label: 'Kanitpam', pct: Math.round(totKan.a/totKan.k*100),  aktual: `${totKan.a}/${totKan.k}`,  pedoman: totKan.p },
                          { label: 'Satpam',   pct: Math.round(totSat.total/totSat.k*100), aktual: `${totSat.total}/${totSat.k}`, pedoman: totSat.p },
                        ].map((row, i) => {
                          // 100%+ = hijau, 90–99% = orange, di bawah 90% = merah — seragam dengan kartu Profiling
                          const stylePct = row.pct >= 100 ? { backgroundColor: '#dcfce7', color: '#166534', border: '1px solid #86efac' } : row.pct >= 90 ? { backgroundColor: '#fef3c7', color: '#92400e', border: '1px solid #fcd34d' } : { backgroundColor: '#fef2f2', color: '#b91c1c', border: '1px solid #fca5a5' };
                          const cellBox = 'inline-block min-w-[52px] text-center text-[11px] font-bold px-2 py-1 rounded-[6px]';
                          return (
                            <tr key={row.label} style={{ backgroundColor: i%2===0?'#fff':'#f9fafb', borderBottom:'1px solid #f3f4f6' }}>
                              <td className="px-3 py-3 text-[12px] font-semibold text-gray-800">{row.label}</td>
                              <td className="px-2 py-3 text-center">
                                <span className={cellBox} style={stylePct}>{row.pct}%</span>
                              </td>
                              <td className="px-2 py-3 text-center">
                                <span className={cellBox} style={stylePct}>{row.aktual}</span>
                              </td>
                              <td className="px-2 py-3 text-center text-[11px] text-gray-600">{row.pedoman}</td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* 2. Satpam Donut Chart — Aktual only (no dropdown) */}
                <div className="bg-white rounded-[14px] shadow-md flex flex-col min-w-0">
                  <div className="px-5 pt-4 pb-2 border-b border-gray-100">
                    <p className="font-bold text-[15px] text-gray-800">Satpam — Komposisi</p>
                  </div>
                  <div className="flex items-center justify-around flex-1 px-4 py-3 relative">
                    {/* Donut SVG with hover */}
                    <div className="relative" style={{ width: 160, height: 160 }}>
                      <svg width="160" height="160" viewBox="0 0 160 160">
                        {donutArcs.map((arc, i) => {
                          const isHov = hoveredBar === (40 + i);
                          return (
                            <path key={i} d={arc.path} fill={arc.color}
                              opacity={isHov ? 1 : hoveredBar !== null && hoveredBar >= 40 && hoveredBar < 43 ? 0.5 : 0.88}
                              stroke={isHov ? arc.color : 'none'} strokeWidth={isHov ? 2 : 0}
                              style={{ cursor: 'pointer', transition: 'opacity 0.15s', filter: isHov ? `drop-shadow(0 0 4px ${arc.color}88)` : 'none' }}
                              onMouseEnter={() => setHoveredBar(40 + i)}
                              onMouseLeave={() => setHoveredBar(null)}
                            />
                          );
                        })}
                        {/* Center text */}
                        <text x="80" y="74" textAnchor="middle" fontSize="16" fontWeight="700" fill="#374151">{donutTotal.toFixed(0)}</text>
                        <text x="80" y="90" textAnchor="middle" fontSize="9" fill="#9CA3AF">Aktual</text>
                      </svg>
                      {/* Hover tooltip */}
                      {hoveredBar !== null && hoveredBar >= 40 && hoveredBar < 43 && (() => {
                        const arc = donutArcs[hoveredBar - 40];
                        return (
                          <div className="absolute pointer-events-none z-20 rounded-[10px] shadow-xl"
                            style={{ top: -10, left: 165, backgroundColor: 'white', border: `1.5px solid ${arc.color}55`, padding: '10px 14px', minWidth: 160 }}>
                            <div className="flex items-center gap-2 mb-2 pb-1.5 border-b border-gray-100">
                              <div className="w-3 h-3 rounded-sm" style={{ backgroundColor: arc.color }}/>
                              <span className="text-[12px] font-bold text-gray-800">{arc.label}</span>
                            </div>
                            <div className="flex justify-between mb-1.5">
                              <span className="text-[11px] text-gray-500">Jumlah</span>
                              <span className="text-[13px] font-bold" style={{ color: arc.color }}>{arc.val.toFixed(0)}</span>
                            </div>
                            <div className="flex justify-between mb-1.5">
                              <span className="text-[11px] text-gray-500">Persentase</span>
                              <span className="text-[12px] font-semibold text-gray-700">{arc.pct}%</span>
                            </div>
                            <div className="flex justify-between pt-1.5 border-t border-gray-100">
                              <span className="text-[11px] text-gray-500">Total</span>
                              <span className="text-[11px] font-semibold text-gray-700">{donutTotal.toFixed(0)}</span>
                            </div>
                          </div>
                        );
                      })()}
                    </div>
                    {/* Legend */}
                    <div className="flex flex-col gap-3 flex-1 pl-4">
                      {donutArcs.map((arc, i) => (
                        <div key={i} className="flex items-center justify-between gap-4"
                          onMouseEnter={() => setHoveredBar(40+i)} onMouseLeave={() => setHoveredBar(null)}
                          style={{ cursor: 'pointer', opacity: hoveredBar === 40+i ? 1 : hoveredBar !== null && hoveredBar >= 40 && hoveredBar < 43 ? 0.5 : 1, transition: 'opacity 0.15s' }}>
                          <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: arc.color }}/>
                            <span className="text-[12px] text-gray-600 font-medium">{arc.label}</span>
                          </div>
                          <div className="text-right">
                            <span className="text-[14px] font-bold" style={{ color: arc.color }}>{arc.val.toFixed(0)}</span>
                            <span className="text-[10px] text-gray-400 ml-1">({arc.pct}%)</span>
                          </div>
                        </div>
                      ))}
                      <div className="flex items-center justify-between gap-4 pt-2 border-t border-gray-100">
                        <span className="text-[11px] font-semibold text-gray-700">Total</span>
                        <span className="text-[14px] font-bold text-gray-800">{donutTotal.toFixed(0)}</span>
                      </div>
                    </div>
                  </div>
                </div>


                {/* 3. Quantity Bar Chart — Komposisi per PSM / Region / Estate (category: Secoreg, Kanitpam, Satpam) */}
                {(() => {
                  const cat = manPowerChartCategory;
                  const perLabel = selectedRegion ? 'Estate' : selectedPSM ? 'Region' : 'PSM';
                  const title = `Komposisi per ${perLabel}`;

                  let rowsForBars = allRows;
                  if (selectedRegion) rowsForBars = allRows.filter(r => r.regionCode === selectedRegion);
                  else if (selectedPSM) rowsForBars = allRows.filter(r => r.psmCode === selectedPSM);

                  const barGroups = (() => {
                    const keyFn = selectedRegion ? (r: MPRow) => r.estateCode : selectedPSM ? (r: MPRow) => r.regionCode : (r: MPRow) => r.psmCode;
                    const labelFn = selectedRegion ? (r: MPRow) => r.estateName : selectedPSM ? (r: MPRow) => r.regionName : (r: MPRow) => r.psmName;
                    const map = new Map<string, { label: string; secoreg: number; secoregPedoman: number; kanitpam: number; kanitpamPedoman: number; satpamOrg: number; satpamBMK: number; satpamBUJP: number; satpamPedoman: number }>();
                    const secoregRegionSeen = new Set<string>();
                    rowsForBars.forEach(r => {
                      const mp = getMp(r);
                      const key = keyFn(r);
                      const cur = map.get(key) || { label: labelFn(r), secoreg: 0, secoregPedoman: 0, kanitpam: 0, kanitpamPedoman: 0, satpamOrg: 0, satpamBMK: 0, satpamBUJP: 0, satpamPedoman: 0 };
                      if (selectedRegion) cur.secoreg = 0;
                      else if (selectedPSM) { if (cur.secoreg === 0) { cur.secoreg = mp.secoreg.aktual; cur.secoregPedoman = mp.secoreg.pedoman; } }
                      else { const rk = `${r.psmCode}:${r.regionCode}`; if (!secoregRegionSeen.has(rk)) { secoregRegionSeen.add(rk); cur.secoreg += mp.secoreg.aktual; cur.secoregPedoman += mp.secoreg.pedoman; } }
                      cur.kanitpam += mp.kanitpam.aktual;
                      cur.kanitpamPedoman += mp.kanitpam.pedoman;
                      cur.satpamOrg += mp.satpam.aktualOrganik;
                      cur.satpamBMK += mp.satpam.aktualBMK;
                      cur.satpamBUJP += mp.satpam.aktualBUJP;
                      cur.satpamPedoman += mp.satpam.pedoman;
                      map.set(key, cur);
                    });
                    return Array.from(map.entries()).map(([key, v]) => ({ key, label: v.label, secoreg: v.secoreg, secoregPedoman: v.secoregPedoman, kanitpam: v.kanitpam, kanitpamPedoman: v.kanitpamPedoman, satpamOrg: v.satpamOrg, satpamBMK: v.satpamBMK, satpamBUJP: v.satpamBUJP, satpamPedoman: v.satpamPedoman }));
                  })();

                  const sub = manPowerChartSubCategory;
                  const maxVal = cat === 'Satpam'
                    ? (sub === 'All' ? Math.max(...barGroups.map(b => b.satpamOrg + b.satpamBMK + b.satpamBUJP), 1)
                       : sub === 'Organik' ? Math.max(...barGroups.map(b => b.satpamOrg), 1)
                       : sub === 'BMK' ? Math.max(...barGroups.map(b => b.satpamBMK), 1)
                       : Math.max(...barGroups.map(b => b.satpamBUJP), 1))
                    : Math.max(...barGroups.map(b => cat === 'Secoreg' ? b.secoreg : b.kanitpam), 1);

                  const W = 420, H = 200;
                  const padL = 44, padR = 16, padT = 12, padB = 28;
                  const n = barGroups.length || 1;
                  const barW = Math.min(24, (W - padL - padR) / n * 0.6);
                  const gap = (W - padL - padR - barW * n) / (n + 1);
                  const xBar = (i: number) => padL + gap + i * (barW + gap);
                  const cH = H - padT - padB;
                  const yScale = cH / maxVal;
                  const yP = (v: number) => padT + cH - v * yScale;

                  const C_ORG = '#2845D6', C_BMK = '#F97A00', C_BUJP = '#005F02';

                  return (
                    <div className="bg-white rounded-[14px] shadow-md flex flex-col min-w-0"
                      style={{ boxShadow: '0 4px 16px rgba(40,69,214,0.10)', border: '1.5px solid #e8eeff' }}>
                      <div className="px-4 pt-3 pb-2 border-b border-gray-100 flex items-center justify-between flex-wrap gap-2">
                        <p className="font-bold text-[14px] text-gray-800">{title}</p>
                        <div className="flex items-center gap-2">
                          <div className="relative">
                            <select
                              value={cat}
                              onChange={e => { setManPowerChartCategory(e.target.value as 'Secoreg' | 'Kanitpam' | 'Satpam'); setManPowerChartSubCategory('All'); }}
                              className="h-[32px] pl-2.5 pr-7 rounded-lg border border-gray-200 bg-white text-[11px] font-medium appearance-none cursor-pointer hover:border-[#2845D6] focus:outline-none focus:ring-2 focus:ring-[#2845D6]/20 min-w-[110px]"
                            >
                              <option value="Secoreg">Secoreg</option>
                              <option value="Kanitpam">Kanitpam</option>
                              <option value="Satpam">Satpam</option>
                            </select>
                            <span className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-gray-400">
                              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6"/></svg>
                            </span>
                          </div>
                          {cat === 'Satpam' && (
                            <div className="relative">
                              <select
                                value={manPowerChartSubCategory}
                                onChange={e => setManPowerChartSubCategory(e.target.value as 'All' | 'Organik' | 'BMK' | 'BUJP')}
                                className="h-[32px] pl-2.5 pr-7 rounded-lg border border-gray-200 bg-white text-[11px] font-medium appearance-none cursor-pointer hover:border-[#2845D6] focus:outline-none focus:ring-2 focus:ring-[#2845D6]/20 min-w-[90px]"
                              >
                                <option value="All">All</option>
                                <option value="Organik">Organik</option>
                                <option value="BMK">BMK</option>
                                <option value="BUJP">BUJP</option>
                              </select>
                              <span className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-gray-400">
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6"/></svg>
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="flex-1 px-3 pt-2 pb-2 relative" style={{ minHeight: 180 }}>
                        {manPowerBarHover !== null && barGroups[manPowerBarHover] && (() => {
                          const b = barGroups[manPowerBarHover];
                          const pedoman = cat === 'Secoreg' ? b.secoregPedoman : cat === 'Kanitpam' ? b.kanitpamPedoman : b.satpamPedoman;
                          const totalJumlah = cat === 'Satpam' ? (sub === 'All' ? b.satpamOrg + b.satpamBMK + b.satpamBUJP : sub === 'Organik' ? b.satpamOrg : sub === 'BMK' ? b.satpamBMK : b.satpamBUJP) : cat === 'Secoreg' ? b.secoreg : b.kanitpam;
                          return (
                            <div className="absolute z-10 bg-white border border-gray-200 rounded-lg shadow-lg px-3 py-2 pointer-events-none" style={{ left: '50%', top: 24, transform: 'translateX(-50%)', minWidth: 160 }}>
                              <div className="text-[11px] font-semibold text-gray-800 border-b border-gray-100 pb-1 mb-1">{perLabel}: {b.label}</div>
                              <div className="text-[10px] text-gray-600">Pedoman: {pedoman}</div>
                              <div className="text-[10px] text-gray-600">{cat === 'Satpam' && sub !== 'All' ? `${sub}: ` : 'Total Jumlah: '}{totalJumlah}</div>
                              {cat === 'Satpam' && sub === 'All' && (
                                <div className="mt-1 pt-1 border-t border-gray-100 text-[10px] text-gray-600">
                                  Komposisi Satpam: Organik {b.satpamOrg}, BMK {b.satpamBMK}, BUJP {b.satpamBUJP}
                                </div>
                              )}
                            </div>
                          );
                        })()}
                        <svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid meet" style={{ overflow: 'visible', display: 'block' }}>
                          {[0, 0.25, 0.5, 0.75, 1].map((pct, i) => {
                            const v = maxVal * pct;
                            const y = yP(v);
                            return (
                              <g key={i}>
                                <line x1={padL} x2={W - padR} y1={y} y2={y} stroke="#f0f0f0" strokeWidth="1"/>
                                <text x={padL - 4} y={y + 3} textAnchor="end" fontSize="9" fill="#9CA3AF">{Math.round(v)}</text>
                              </g>
                            );
                          })}
                          <line x1={padL} x2={W - padR} y1={padT + cH} y2={padT + cH} stroke="#e5e7eb" strokeWidth="1.5"/>

                          {barGroups.map((b, i) => {
                            const x0 = xBar(i);
                            const hover = manPowerBarHover === i;
                            if (cat === 'Satpam') {
                              const y0 = padT + cH;
                              if (sub === 'All') {
                                const hOrg = (b.satpamOrg / maxVal) * cH;
                                const hBMK = (b.satpamBMK / maxVal) * cH;
                                const hBUJP = (b.satpamBUJP / maxVal) * cH;
                                const total = b.satpamOrg + b.satpamBMK + b.satpamBUJP;
                                const barTop = y0 - hBUJP - hBMK - hOrg;
                                return (
                                  <g key={b.key} onMouseEnter={() => setManPowerBarHover(i)} onMouseLeave={() => setManPowerBarHover(null)} style={{ cursor: 'pointer' }}>
                                    <rect x={x0} y={y0 - hBUJP} width={barW} height={hBUJP} fill={C_BUJP} rx="2" opacity={hover ? 0.9 : 1} stroke={hover ? '#1e3a8a' : 'none'} strokeWidth={hover ? 1.5 : 0}/>
                                    <rect x={x0} y={y0 - hBUJP - hBMK} width={barW} height={hBMK} fill={C_BMK} rx="2" opacity={hover ? 0.9 : 1} stroke={hover ? '#1e3a8a' : 'none'} strokeWidth={hover ? 1.5 : 0}/>
                                    <rect x={x0} y={y0 - hBUJP - hBMK - hOrg} width={barW} height={hOrg} fill={C_ORG} rx="2" opacity={hover ? 0.9 : 1} stroke={hover ? '#1e3a8a' : 'none'} strokeWidth={hover ? 1.5 : 0}/>
                                    <text x={x0 + barW / 2} y={barTop - 4} textAnchor="middle" fontSize="10" fill="#374151" fontWeight="600">{total}</text>
                                    <text x={x0 + barW / 2} y={H - 8} textAnchor="middle" fontSize="9" fill="#6B7280" fontWeight="500">{b.label.length > 8 ? b.label.slice(0, 7) + '…' : b.label}</text>
                                  </g>
                                );
                              }
                              const val = sub === 'Organik' ? b.satpamOrg : sub === 'BMK' ? b.satpamBMK : b.satpamBUJP;
                              const h = (val / maxVal) * cH;
                              const fill = sub === 'Organik' ? C_ORG : sub === 'BMK' ? C_BMK : C_BUJP;
                              return (
                                <g key={b.key} onMouseEnter={() => setManPowerBarHover(i)} onMouseLeave={() => setManPowerBarHover(null)} style={{ cursor: 'pointer' }}>
                                  <rect x={x0} y={y0 - h} width={barW} height={h} fill={fill} rx="4" opacity={hover ? 0.9 : 1} stroke={hover ? '#1e3a8a' : 'none'} strokeWidth={hover ? 1.5 : 0}/>
                                  <text x={x0 + barW / 2} y={y0 - h - 4} textAnchor="middle" fontSize="10" fill="#374151" fontWeight="600">{val}</text>
                                  <text x={x0 + barW / 2} y={H - 8} textAnchor="middle" fontSize="9" fill="#6B7280" fontWeight="500">{b.label.length > 8 ? b.label.slice(0, 7) + '…' : b.label}</text>
                                </g>
                              );
                            }
                            const val = cat === 'Secoreg' ? b.secoreg : b.kanitpam;
                            const h = (val / maxVal) * cH;
                            return (
                              <g key={b.key} onMouseEnter={() => setManPowerBarHover(i)} onMouseLeave={() => setManPowerBarHover(null)} style={{ cursor: 'pointer' }}>
                                <rect x={x0} y={yP(val)} width={barW} height={h} fill={cat === 'Secoreg' ? '#2845D6' : '#F97A00'} rx="4" opacity={hover ? 0.9 : 1} stroke={hover ? '#1e3a8a' : 'none'} strokeWidth={hover ? 1.5 : 0}/>
                                <text x={x0 + barW / 2} y={yP(val) - 4} textAnchor="middle" fontSize="10" fill="#374151" fontWeight="600">{val}</text>
                                <text x={x0 + barW / 2} y={H - 8} textAnchor="middle" fontSize="9" fill="#6B7280" fontWeight="500">{b.label.length > 8 ? b.label.slice(0, 7) + '…' : b.label}</text>
                              </g>
                            );
                          })}
                        </svg>
                      </div>
                      {cat === 'Satpam' && (
                        <div className="px-4 pb-2 flex justify-center flex-wrap gap-4 border-t border-gray-100 pt-2">
                          <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-sm" style={{ backgroundColor: C_ORG }}/><span className="text-[9px] text-gray-600">Aktual Organik</span></div>
                          <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-sm" style={{ backgroundColor: C_BMK }}/><span className="text-[9px] text-gray-600">Aktual BMK</span></div>
                          <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-sm" style={{ backgroundColor: C_BUJP }}/><span className="text-[9px] text-gray-600">Aktual BUJP</span></div>
                        </div>
                      )}
                    </div>
                  );
                })()}


              </div>

              {/* MAIN TABLE — title, sticky toolbar, Tabel Rincian (separate block so it never overlaps cards) */}
              <div className="bg-white rounded-[14px] shadow-md flex flex-col flex-1 min-h-0">
                {/* Sticky toolbar: title + Riwayat + Edit/Save — stays visible when scrolling */}
                <div className="sticky top-0 z-30 flex items-center justify-between gap-4 px-4 py-3 border-b border-gray-200 bg-white rounded-t-[14px] shadow-sm">
                  <h2 className="font-bold text-[15px] text-gray-800">Tabel Rincian Man Power</h2>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        const esc = (v: string | number) => (typeof v === 'string' && (v.includes(',') || v.includes('"') || v.includes('\n')) ? '"' + v.replace(/"/g, '""') + '"' : String(v));
                        const header = 'PSM,Region,Estate,Secoreg Pedoman,Secoreg Kebutuhan,Secoreg Aktual,Kanitpam Pedoman,Kanitpam Kebutuhan,Kanitpam Aktual,Satpam Pedoman,Satpam Kebutuhan,Satpam Aktual Organik,Satpam Aktual BMK,Satpam Aktual BUJP,Satpam Total Aktual';
                        const rows = grouped.map(r => {
                          const mp = getMp(r);
                          return [r.psmName, r.regionName, r.estateName, mp.secoreg.pedoman, mp.secoreg.kebutuhan, mp.secoreg.aktual, mp.kanitpam.pedoman, mp.kanitpam.kebutuhan, mp.kanitpam.aktual, mp.satpam.pedoman, mp.satpam.kebutuhan, mp.satpam.aktualOrganik, mp.satpam.aktualBMK, mp.satpam.aktualBUJP, mp.satpam.totalAktual];
                        });
                        const csv = '\uFEFF' + header + '\n' + rows.map(row => row.map(esc).join(',')).join('\n');
                        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
                        const a = document.createElement('a');
                        a.href = URL.createObjectURL(blob);
                        a.download = `rincian-man-power-${new Date().toISOString().slice(0,10)}.csv`;
                        a.click();
                        URL.revokeObjectURL(a.href);
                      }}
                      className="h-[34px] px-3 rounded-lg border border-gray-200 bg-white text-[11px] font-semibold text-gray-700 hover:bg-gray-50 flex items-center gap-1.5"
                    >
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                      Export
                    </button>
                    <button
                      type="button"
                      onClick={() => setActivePage('manpower-history')}
                      className="h-[34px] px-4 rounded-lg border border-gray-300 text-gray-700 text-[12px] font-medium hover:bg-gray-50 flex items-center gap-2"
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                      Riwayat Perubahan
                    </button>
                    {!manPowerEditMode ? (
                      <button
                        type="button"
                        onClick={() => setManPowerEditMode(true)}
                        className="h-[34px] px-4 rounded-lg border border-[#2845D6] text-[#2845D6] text-[12px] font-semibold hover:bg-[#2845D6]/5 transition-colors"
                      >
                        Ubah
                      </button>
                    ) : (
                      <>
                        <button
                          type="button"
                          onClick={() => { setManPowerEditMode(false); setManPowerPatches({}); setManPowerRegionPatches({}); }}
                          className="h-[34px] px-4 rounded-lg border border-gray-300 text-gray-700 text-[12px] font-medium hover:bg-gray-50"
                        >
                          Batal
                        </button>
                        <button
                          type="button"
                          onClick={() => setManPowerEditMode(false)}
                          className="h-[34px] px-4 rounded-lg bg-[#2845D6] text-white text-[12px] font-semibold hover:opacity-90"
                        >
                          Simpan
                        </button>
                      </>
                    )}
                  </div>
                </div>
                <div className="overflow-x-auto">
                <table className="border-collapse" style={{ fontSize: 12, width: '100%' }}>
                  <thead className="sticky top-0 z-20">
                    {/* Row 1: PSM/Region/Estate (rowSpan=2) + group headers */}
                    <tr style={{ backgroundColor: '#1e3a8a' }}>
                      <th rowSpan={2} className="text-white text-[11px] font-bold px-3 py-3 border border-blue-700 text-center align-middle" style={{ minWidth: 70 }}>PSM</th>
                      <th rowSpan={2} className="text-white text-[11px] font-bold px-3 py-3 border border-blue-700 text-center align-middle" style={{ minWidth: 80 }}>Region</th>
                      <th rowSpan={2} className="text-white text-[11px] font-bold px-3 py-3 border border-blue-700 text-center align-middle" style={{ minWidth: 70 }}>Estate</th>
                      <th colSpan={3} className="text-white text-[11px] font-bold px-2 py-2 border border-blue-700 text-center">Secoreg</th>
                      <th colSpan={3} className="text-white text-[11px] font-bold px-2 py-2 border border-blue-700 text-center">Kanitpam</th>
                      <th colSpan={6} className="text-white text-[11px] font-bold px-2 py-2 border border-blue-700 text-center">Satpam</th>
                    </tr>
                    {/* Row 2: Pedoman / Kebutuhan / Aktual (per category) */}
                    <tr style={{ backgroundColor: '#2845D6' }}>
                      {['Pedoman','Kebutuhan','Aktual','Pedoman','Kebutuhan','Aktual','Pedoman','Kebutuhan','Aktual Organik','Aktual BMK','Aktual BUJP','Total Aktual'].map((h,i) => (
                        <th key={i} className="text-white text-[10px] font-semibold px-2 py-2 border border-blue-400 text-center" style={{ minWidth: 68 }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {grouped.map((row, idx) => {
                      const bg = idx % 2 === 0 ? '#ffffff' : '#f8faff';
                      const pColor = row.psmPriority==='high'?'#EC1B23':row.psmPriority==='amber'?'#F97A00':'#005F02';
                      return (
                        <tr key={`${row.estateCode}-${idx}`} style={{ backgroundColor: bg, borderBottom: '1px solid #e5e7eb' }}>
                          {row.showPSM && (
                            <td rowSpan={row.psmRowspan} className="text-center align-middle border border-gray-200 font-bold text-[12px]"
                              style={{ backgroundColor: '#EBF1FC', borderLeft: `4px solid ${pColor}`, padding: '8px 12px' }}>
                              {row.psmName}
                            </td>
                          )}
                          {row.showRegion && (
                            <td rowSpan={row.regionRowspan} className="text-center align-middle border border-gray-200 text-[11px] font-semibold"
                              style={{ backgroundColor: '#f0f5ff', padding: '8px 10px' }}>
                              {row.regionName}
                            </td>
                          )}
                          <td className="px-3 py-2 text-center border border-gray-200 text-[11px] font-medium text-gray-700">{row.estateName}</td>
                          {/* Secoreg: 1 per region — show once per region with rowSpan; editable in edit mode */}
                          {row.showRegion ? (
                            (() => {
                              const sec = getMp(row).secoreg;
                              const red = sec.aktual < sec.kebutuhan;
                              if (manPowerEditMode) {
                                return (
                                  <>
                                    <td rowSpan={row.regionRowspan} className="px-1 py-1 text-center border border-gray-200 align-middle">
                                      <input type="number" min={0} value={sec.pedoman} onChange={e => setRegionPatch(row.regionCode, 'pedoman', parseInt(e.target.value, 10) || 0)} className="w-full max-w-[56px] text-center text-[11px] border border-gray-200 rounded px-1 py-0.5" />
                                    </td>
                                    <td rowSpan={row.regionRowspan} className="px-1 py-1 text-center border border-gray-200 align-middle">
                                      <input type="number" min={0} value={sec.kebutuhan} onChange={e => setRegionPatch(row.regionCode, 'kebutuhan', parseInt(e.target.value, 10) || 0)} className="w-full max-w-[56px] text-center text-[11px] border border-gray-200 rounded px-1 py-0.5" />
                                    </td>
                                    <td rowSpan={row.regionRowspan} className="px-1 py-1 text-center border border-gray-200 align-middle">
                                      <input type="number" min={0} value={sec.aktual} onChange={e => setRegionPatch(row.regionCode, 'aktual', parseInt(e.target.value, 10) || 0)} className="w-full max-w-[56px] text-center text-[11px] border border-gray-200 rounded px-1 py-0.5" />
                                    </td>
                                  </>
                                );
                              }
                              return (
                                <>
                                  <td rowSpan={row.regionRowspan} className="px-2 py-2 text-center border border-gray-200 text-[11px] text-gray-500 align-middle">{sec.pedoman}</td>
                                  <td rowSpan={row.regionRowspan} className="px-2 py-2 text-center border border-gray-200 text-[11px] text-gray-500 align-middle">{sec.kebutuhan}</td>
                                  <td rowSpan={row.regionRowspan} className="px-2 py-2 text-center border border-gray-200 text-[11px] font-semibold align-middle" style={red ? { color: '#B91C1C', backgroundColor: '#FEF2F2' } : { color: '#374151' }}>{sec.aktual}</td>
                                </>
                              );
                            })()
                          ) : null}
                          {(() => {
                            const mp = getMp(row);
                            const cell = (val: number, isAktual: boolean, kebutuhan: number, section: 'kanitpam' | 'satpam', field: string) => {
                              const red = isAktual && val < kebutuhan;
                              if (manPowerEditMode && (section !== 'satpam' || ['aktualOrganik','aktualBMK','aktualBUJP','totalAktual'].includes(field) || field === 'pedoman' || field === 'kebutuhan')) {
                                return (
                                  <td key={`${section}-${field}`} className="px-1 py-1 text-center border border-gray-200">
                                    <input type="number" min={0} value={val} onChange={e => setPatch(row.estateCode, section, field, parseInt(e.target.value, 10) || 0)} className="w-full max-w-[56px] text-center text-[11px] border border-gray-200 rounded px-1 py-0.5" />
                                  </td>
                                );
                              }
                              return (
                                <td key={`${section}-${field}`} className={`px-2 py-2 text-center border border-gray-200 text-[11px] ${isAktual ? 'font-semibold' : 'text-gray-500'}`} style={red ? { color: '#B91C1C', backgroundColor: '#FEF2F2' } : isAktual ? { color: '#374151' } : undefined}>{val}</td>
                              );
                            };
                            return (
                              <>
                                {/* Kanitpam: 1 per estate */}
                                {cell(mp.kanitpam.pedoman, false, 0, 'kanitpam', 'pedoman')}
                                {cell(mp.kanitpam.kebutuhan, false, 0, 'kanitpam', 'kebutuhan')}
                                {cell(mp.kanitpam.aktual, true, mp.kanitpam.kebutuhan, 'kanitpam', 'aktual')}
                                {/* Satpam */}
                                {cell(mp.satpam.pedoman, false, 0, 'satpam', 'pedoman')}
                                {cell(mp.satpam.kebutuhan, false, 0, 'satpam', 'kebutuhan')}
                                {cell(mp.satpam.aktualOrganik, false, 0, 'satpam', 'aktualOrganik')}
                                {cell(mp.satpam.aktualBMK, false, 0, 'satpam', 'aktualBMK')}
                                {cell(mp.satpam.aktualBUJP, false, 0, 'satpam', 'aktualBUJP')}
                                {cell(mp.satpam.totalAktual, true, mp.satpam.kebutuhan, 'satpam', 'totalAktual')}
                              </>
                            );
                          })()}
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
                </div>
              </div>

            </div>
          </div>
        );
      })()}

      {/* ══════════════════════════════════════════════════════════════
          MAN POWER — RIWAYAT PERUBAHAN (History log page)
      ══════════════════════════════════════════════════════════════ */}
      {activePage === 'manpower-history' && (() => {
        const PL = 213;
        const dummyLogs = [
          { id: 1, waktu: '08/03/2026 14:32', user: 'psm1', aksi: 'Mengubah Total Aktual Satpam Estate ADPE dari 17 menjadi 18' },
          { id: 2, waktu: '08/03/2026 13:15', user: 'admin.region', aksi: 'Mengubah Aktual Kanitpam Estate KULE dari 1 menjadi 2' },
          { id: 3, waktu: '07/03/2026 16:45', user: 'psm2', aksi: 'Mengubah Pedoman Satpam Estate LPYE dari 18 menjadi 20' },
          { id: 4, waktu: '07/03/2026 11:20', user: 'psm1', aksi: 'Mengubah Aktual Organik Satpam Estate ADPE dari 14 menjadi 15' },
          { id: 5, waktu: '06/03/2026 09:00', user: 'admin.region', aksi: 'Menyimpan perubahan data Man Power untuk Region JAMBI 1' },
        ];
        return (
          <div className="absolute flex flex-col" style={{ left: PL, right: 0, top: 0, bottom: 0, backgroundColor: '#f8f9fc', zIndex: 5, overflow: 'hidden' }}>
            <div className="bg-white border-b border-gray-200 shrink-0 flex items-center px-4 gap-4" style={{ minHeight: 56, height: 56 }}>
              <button
                onClick={() => setActivePage('manpower')}
                className="flex items-center gap-2 h-[36px] pl-2.5 pr-3 rounded-lg text-white text-[12px] font-medium transition-colors hover:opacity-90"
                style={{ backgroundColor: '#2845D6', boxShadow: '0 1px 2px rgba(0,0,0,0.06)' }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
                Detail Man Power
              </button>
              <span className="text-[15px] font-bold text-gray-800">Riwayat Perubahan Data Man Power</span>
            </div>
            <div className="p-4 flex-1 min-h-0 overflow-y-auto">
              <div className="bg-white rounded-[14px] shadow-md overflow-hidden max-w-4xl">
                <div className="px-5 py-4 border-b border-gray-100">
                  <p className="font-bold text-[15px] text-gray-800">Log perubahan data oleh PIC</p>
                  <p className="text-[12px] text-gray-500 mt-0.5">Siapa dan kapan terakhir mengubah data Man Power.</p>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse" style={{ fontSize: 12 }}>
                    <thead>
                      <tr style={{ backgroundColor: '#2845D6' }}>
                        <th className="text-left text-[11px] text-white font-semibold px-4 py-3">Waktu</th>
                        <th className="text-left text-[11px] text-white font-semibold px-4 py-3">User</th>
                        <th className="text-left text-[11px] text-white font-semibold px-4 py-3">Aksi</th>
                      </tr>
                    </thead>
                    <tbody>
                      {dummyLogs.map((log, i) => (
                        <tr key={log.id} style={{ backgroundColor: i % 2 === 0 ? '#fff' : '#f9fafb', borderBottom: '1px solid #f3f4f6' }}>
                          <td className="px-4 py-3 text-[12px] text-gray-600">{log.waktu}</td>
                          <td className="px-4 py-3 text-[12px] font-medium text-gray-800">{log.user}</td>
                          <td className="px-4 py-3 text-[12px] text-gray-700">{log.aksi}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        );
      })()}

      {/* ══════════════════════════════════════════════════════════════
          BASIC INFRASTRUCTURE DETAIL PAGE
      ══════════════════════════════════════════════════════════════ */}
      {activePage === 'basicinfra' && (() => {
        const PL = 213;

        // ── DATA per estate (Kendaraan Patroli, Pos Jaga, Parit, Portal, Warning Signage, Surveillance Tower)
        const biData = hierarchicalData.map(psm => ({
          ...psm,
          regions: psm.regions.map(region => ({
            ...region,
            estates: region.estates.map(estate => {
              const p = estate.priority;
              // Kendaraan Patroli: Mobil + Motor
              const kpMRKeb=2, kpMRAkt=p==='high'?1:p==='amber'?2:2, kpMRPed=2;
              const kpMDKeb=1, kpMDAkt=p==='high'?0:p==='amber'?1:1, kpMDPed=1;
              // Pos Jaga: Utama, Akses, Pringgan, Fasilitas, Emplasmen, Bantu
              const pjUKeb=1,  pjUAkt=p==='high'?0:1,  pjAPed=1, pjAKeb=2,  pjAAkt=p==='high'?1:2;
              const pjPKeb=2,  pjPAkt=p==='high'?1:p==='amber'?2:2;
              const pjFKeb=1,  pjFAkt=p==='high'?0:1;
              const pjEKeb=3,  pjEAkt=p==='high'?2:p==='amber'?3:3;
              const pjBKeb=1,  pjBAkt=p==='high'?0:1;
              // Parit Pengamanan: Parit 6, Parit 4, Parit 2 (dalam km)
              const ppP6Keb=5,  ppP6Akt=p==='high'?3:p==='amber'?4:5;
              const ppP4Keb=8,  ppP4Akt=p==='high'?5:p==='amber'?7:8;
              const ppP2Keb=10, ppP2Akt=p==='high'?6:p==='amber'?9:10;
              // Portal
              const porKeb=3, porAkt=p==='high'?2:p==='amber'?3:3;
              // Warning Signage
              const wsKeb=5, wsAkt=p==='high'?3:p==='amber'?4:5;
              // Surveillance Tower
              const stKeb=2, stAkt=p==='high'?1:p==='amber'?2:2;
              return {
                ...estate,
                bi: {
                  kpMR: { kebutuhan: kpMRKeb, pedoman: kpMRPed, aktual: kpMRAkt },
                  kpMD: { kebutuhan: kpMDKeb, pedoman: kpMDPed, aktual: kpMDAkt },
                  pjU:  { kebutuhan: pjUKeb,  aktual: pjUAkt },
                  pjA:  { kebutuhan: pjAKeb,  pedoman: pjAPed, aktual: pjAAkt },
                  pjP:  { kebutuhan: pjPKeb,  aktual: pjPAkt },
                  pjF:  { kebutuhan: pjFKeb,  aktual: pjFAkt },
                  pjE:  { kebutuhan: pjEKeb,  aktual: pjEAkt },
                  pjB:  { kebutuhan: pjBKeb,  aktual: pjBAkt },
                  ppP6: { kebutuhan: ppP6Keb, aktual: ppP6Akt },
                  ppP4: { kebutuhan: ppP4Keb, aktual: ppP4Akt },
                  ppP2: { kebutuhan: ppP2Keb, aktual: ppP2Akt },
                  por:  { kebutuhan: porKeb,  aktual: porAkt },
                  ws:   { kebutuhan: wsKeb,   aktual: wsAkt },
                  st:   { kebutuhan: stKeb,   aktual: stAkt },
                }
              };
            })
          }))
        }));

        type BIRow = {
          psmName: string; psmCode: string; psmPriority: Priority;
          regionName: string; regionCode: string;
          estateName: string; estateCode: string; priority: Priority;
          bi: ReturnType<typeof biData[0]['regions'][0]['estates'][0]['bi'] extends infer T ? () => T : never>;
        };

        const allBIRows: any[] = [];
        biData.forEach(psm => psm.regions.forEach(region => region.estates.forEach(estate => {
          allBIRows.push({ psmName: psm.name, psmCode: psm.code, psmPriority: psm.priority, regionName: region.name, regionCode: region.code, estateName: estate.name, estateCode: estate.code, priority: estate.priority, bi: estate.bi });
        })));

        const filteredBIRows = allBIRows.filter(r => {
          if (selectedEstate) return r.estateCode === selectedEstate;
          if (selectedRegion) return r.regionCode === selectedRegion;
          if (selectedPSM)    return r.psmCode === selectedPSM;
          return true;
        });

        const groupedBI = filteredBIRows.map((r, idx, arr) => {
          const showPSM    = idx === 0 || arr[idx-1].psmCode !== r.psmCode;
          const showRegion = idx === 0 || arr[idx-1].regionCode !== r.regionCode || arr[idx-1].psmCode !== r.psmCode;
          const psmRowspan    = showPSM    ? arr.filter((x:any) => x.psmCode === r.psmCode).length : 0;
          const regionRowspan = showRegion ? arr.filter((x:any) => x.regionCode === r.regionCode && x.psmCode === r.psmCode).length : 0;
          return { ...r, psmRowspan, regionRowspan, showPSM, showRegion };
        });

        const getBI = (row: any) => {
          const p = basicInfraPatches[row.estateCode];
          if (!p) return row.bi;
          const bi = row.bi;
          return {
            kpMR: { ...bi.kpMR, ...p.kpMR },
            kpMD: { ...bi.kpMD, ...p.kpMD },
            pjU: { ...bi.pjU, ...p.pjU }, pjA: { ...bi.pjA, ...p.pjA }, pjP: { ...bi.pjP, ...p.pjP }, pjF: { ...bi.pjF, ...p.pjF }, pjE: { ...bi.pjE, ...p.pjE }, pjB: { ...bi.pjB, ...p.pjB },
            ppP6: { ...bi.ppP6, ...p.ppP6 }, ppP4: { ...bi.ppP4, ...p.ppP4 }, ppP2: { ...bi.ppP2, ...p.ppP2 },
            por: { ...bi.por, ...p.por }, ws: { ...bi.ws, ...p.ws }, st: { ...bi.st, ...p.st },
          };
        };
        const setBIPatch = (estateCode: string, section: string, field: string, value: number) => {
          setBasicInfraPatches(prev => ({
            ...prev,
            [estateCode]: {
              ...prev[estateCode],
              [section]: { ...(prev[estateCode]?.[section] ?? {}), [field]: value },
            },
          }));
        };

        // Summary totals for top widgets
        const totKP = {
          mrK: filteredBIRows.reduce((s:number,r:any)=>s+r.bi.kpMR.kebutuhan,0),
          mrA: filteredBIRows.reduce((s:number,r:any)=>s+r.bi.kpMR.aktual,0),
          mdK: filteredBIRows.reduce((s:number,r:any)=>s+r.bi.kpMD.kebutuhan,0),
          mdA: filteredBIRows.reduce((s:number,r:any)=>s+r.bi.kpMD.aktual,0),
        };
        const totPJ = {
          uK: filteredBIRows.reduce((s:number,r:any)=>s+r.bi.pjU.kebutuhan,0),
          uA: filteredBIRows.reduce((s:number,r:any)=>s+r.bi.pjU.aktual,0),
          aK: filteredBIRows.reduce((s:number,r:any)=>s+r.bi.pjA.kebutuhan,0),
          aA: filteredBIRows.reduce((s:number,r:any)=>s+r.bi.pjA.aktual,0),
          pK: filteredBIRows.reduce((s:number,r:any)=>s+r.bi.pjP.kebutuhan,0),
          pA: filteredBIRows.reduce((s:number,r:any)=>s+r.bi.pjP.aktual,0),
          fK: filteredBIRows.reduce((s:number,r:any)=>s+r.bi.pjF.kebutuhan,0),
          fA: filteredBIRows.reduce((s:number,r:any)=>s+r.bi.pjF.aktual,0),
          eK: filteredBIRows.reduce((s:number,r:any)=>s+r.bi.pjE.kebutuhan,0),
          eA: filteredBIRows.reduce((s:number,r:any)=>s+r.bi.pjE.aktual,0),
          bK: filteredBIRows.reduce((s:number,r:any)=>s+r.bi.pjB.kebutuhan,0),
          bA: filteredBIRows.reduce((s:number,r:any)=>s+r.bi.pjB.aktual,0),
        };
        const totPP = {
          p6K: filteredBIRows.reduce((s:number,r:any)=>s+r.bi.ppP6.kebutuhan,0),
          p6A: filteredBIRows.reduce((s:number,r:any)=>s+r.bi.ppP6.aktual,0),
          p4K: filteredBIRows.reduce((s:number,r:any)=>s+r.bi.ppP4.kebutuhan,0),
          p4A: filteredBIRows.reduce((s:number,r:any)=>s+r.bi.ppP4.aktual,0),
          p2K: filteredBIRows.reduce((s:number,r:any)=>s+r.bi.ppP2.kebutuhan,0),
          p2A: filteredBIRows.reduce((s:number,r:any)=>s+r.bi.ppP2.aktual,0),
        };
        const totPor = { k: filteredBIRows.reduce((s:number,r:any)=>s+r.bi.por.kebutuhan,0), a: filteredBIRows.reduce((s:number,r:any)=>s+r.bi.por.aktual,0) };
        const totWS  = { k: filteredBIRows.reduce((s:number,r:any)=>s+r.bi.ws.kebutuhan,0),  a: filteredBIRows.reduce((s:number,r:any)=>s+r.bi.ws.aktual,0) };
        const totST  = { k: filteredBIRows.reduce((s:number,r:any)=>s+r.bi.st.kebutuhan,0),  a: filteredBIRows.reduce((s:number,r:any)=>s+r.bi.st.aktual,0) };

        const pct = (a:number,k:number) => k===0?100:Math.round(a/k*100);
        const cellColor = (a:number,k:number) => a>=k?'#374151':a>=k*0.85?'#D97706':'#EC1B23';
        const cellBg   = (a:number,k:number) => a>=k?'transparent':a>=k*0.85?'#FEF3C7':'#FEF2F2';

        let rowsForBIChart = allBIRows;
        if (selectedEstate) rowsForBIChart = allBIRows.filter((r: any) => r.estateCode === selectedEstate);
        else if (selectedRegion) rowsForBIChart = allBIRows.filter((r: any) => r.regionCode === selectedRegion);
        else if (selectedPSM) rowsForBIChart = allBIRows.filter((r: any) => r.psmCode === selectedPSM);
        const biPerLabel = selectedRegion ? 'Estate' : selectedPSM ? 'Region' : 'PSM';
        const biKeyFn = selectedRegion ? (r: any) => r.estateCode : selectedPSM ? (r: any) => r.regionCode : (r: any) => r.psmCode;
        const biLabelFn = selectedRegion ? (r: any) => r.estateName : selectedPSM ? (r: any) => r.regionName : (r: any) => r.psmName;
        const biCat = basicInfraChartCategory;
        const biSub = basicInfraChartSub;
        type BIBarGroup = { key: string; label: string; values: number[]; total: number };
        const biBarGroups: BIBarGroup[] = (() => {
          const map = new Map<string, { label: string; values: number[] }>();
          const getValues = (r: any) => {
            const bi = getBI(r);
            let arr: number[];
            if (biCat === 'Kendaraan Patroli') arr = [bi.kpMR.aktual, bi.kpMD.aktual];
            else if (biCat === 'Pos Jaga') arr = [bi.pjU.aktual, bi.pjA.aktual, bi.pjP.aktual, bi.pjF.aktual, bi.pjE.aktual, bi.pjB.aktual];
            else if (biCat === 'Parit Pengamanan') arr = [bi.ppP6.aktual, bi.ppP4.aktual, bi.ppP2.aktual];
            else arr = [bi.por.aktual];
            if (biSub === 'All') return arr;
            const subIndex = biCat === 'Kendaraan Patroli' ? { 'Mobil': 0, 'Motor': 1 }[biSub]
              : biCat === 'Pos Jaga' ? { 'Utama': 0, 'Akses': 1, 'Pringgan': 2, 'Fasilitas': 3, 'Emplasmen': 4, 'Bantu': 5 }[biSub]
              : biCat === 'Parit Pengamanan' ? { 'Parit 6': 0, 'Parit 4': 1, 'Parit 2': 2 }[biSub] : undefined;
            if (subIndex === undefined) return arr;
            return [arr[subIndex] ?? 0];
          };
          rowsForBIChart.forEach((r: any) => {
            const key = biKeyFn(r);
            const values = getValues(r);
            const cur = map.get(key);
            if (!cur) map.set(key, { label: biLabelFn(r), values: [...values] });
            else cur.values = cur.values.map((v, i) => v + (values[i] ?? 0));
          });
          return Array.from(map.entries()).map(([key, v]) => ({ key, label: v.label, values: v.values, total: v.values.reduce((s, n) => s + n, 0) }));
        })();
        const biStacked = biSub === 'All' && (biCat === 'Kendaraan Patroli' || biCat === 'Pos Jaga' || biCat === 'Parit Pengamanan');
        const biLegendItems = biStacked ? (biCat === 'Kendaraan Patroli' ? [{ label: 'Mobil', color: '#2845D6' }, { label: 'Motor', color: '#5b7aff' }]
          : biCat === 'Pos Jaga' ? [{ label: 'Utama', color: '#2845D6' }, { label: 'Akses', color: '#F97A00' }, { label: 'Pringgan', color: '#005F02' }, { label: 'Fasilitas', color: '#7c3aed' }, { label: 'Emplasmen', color: '#0d9488' }, { label: 'Bantu', color: '#dc2626' }]
          : biCat === 'Parit Pengamanan' ? [{ label: 'Parit 6', color: '#2845D6' }, { label: 'Parit 4', color: '#F97A00' }, { label: 'Parit 2', color: '#005F02' }]
          : []) : [];

        return (
          <div className="absolute flex flex-col" style={{ left: PL, right: 0, top: 0, bottom: 0, backgroundColor: '#f8f9fc', zIndex: 5, overflow: 'hidden' }}>
            {/* ── HEADER: same as Man Power ── */}
            <div className="bg-white border-b border-gray-200 shrink-0 flex items-center px-4 gap-4" style={{ minHeight: 56, height: 56 }}>
              <button
                onClick={() => setActivePage('profiling')}
                className="flex items-center gap-2 h-[36px] pl-2.5 pr-3 rounded-lg text-white text-[12px] font-medium transition-colors hover:opacity-90 active:opacity-95"
                style={{ backgroundColor: '#2845D6', boxShadow: '0 1px 2px rgba(0,0,0,0.06)' }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
                Profil
              </button>
              <span className="text-[15px] font-bold text-gray-800">Detail Infrastruktur Dasar</span>
              <div className="flex items-center gap-2">
                {[
                  { value: selectedPSM, placeholder: 'SEMUA PSM', options: psmOptions.map((p:any)=>({code:p.code,name:p.name})), onChange: (v:string)=>{setSelectedPSM(v);setSelectedRegion('');setSelectedEstate('');} },
                  { value: selectedRegion, placeholder: 'SEMUA REGION', options: regionOptions.map((r:any)=>({code:r.code,name:r.name})), onChange: (v:string)=>{setSelectedRegion(v);setSelectedEstate('');if(v&&!selectedPSM){const p=hierarchicalData.find((p:any)=>p.regions.some((rr:any)=>rr.code===v));if(p)setSelectedPSM(p.code);}} },
                  { value: selectedEstate, placeholder: 'SEMUA ESTATE', options: estateOptions.map((e:any)=>({code:e.code,name:e.name})), onChange: (v:string)=>{setSelectedEstate(v);if(v)hierarchicalData.forEach((p:any)=>p.regions.forEach((r:any)=>{if(r.estates.some((e:any)=>e.code===v)){if(!selectedPSM)setSelectedPSM(p.code);if(!selectedRegion)setSelectedRegion(r.code);}}));} },
                ].map((dd:any) => (
                  <div key={dd.placeholder} className="relative">
                    <select value={dd.value} onChange={e=>dd.onChange(e.target.value)} className="h-[36px] pl-3 pr-8 rounded-lg border border-gray-200 bg-white text-[12px] text-gray-700 font-medium appearance-none cursor-pointer hover:border-[#2845D6] focus:outline-none focus:ring-2 focus:ring-[#2845D6]/20 focus:border-[#2845D6] min-w-[140px]">
                      <option value="">{dd.placeholder}</option>
                      {dd.options.map((o:any)=><option key={o.code} value={o.code}>{o.name}</option>)}
                    </select>
                    <span className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6"/></svg>
                    </span>
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-2">
                <select value={selectedYear} onChange={e=>setSelectedYear(Number(e.target.value))} className="h-[36px] pl-2.5 pr-7 rounded-lg border border-gray-200 bg-white text-[12px] text-gray-700 appearance-none cursor-pointer hover:border-[#2845D6] focus:outline-none focus:ring-2 focus:ring-[#2845D6]/20" style={{ width: 76 }}>{years.map((y:any)=><option key={y} value={y}>{y}</option>)}</select>
                <select value={selectedMonth} onChange={e=>setSelectedMonth(Number(e.target.value))} className="h-[36px] pl-2.5 pr-7 rounded-lg border border-gray-200 bg-white text-[12px] text-gray-700 appearance-none cursor-pointer hover:border-[#2845D6] focus:outline-none focus:ring-2 focus:ring-[#2845D6]/20" style={{ width: 64 }}>{monthNames.map((m:any,i:number)=><option key={m} value={i+1}>{m}</option>)}</select>
              </div>
              <div className="flex-1" />
              <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
                <span className="text-[13px] text-gray-600 font-medium">Selamat datang, <span className="text-gray-900">{selectedEstate || selectedRegion || selectedPSM || 'Dashboard'}</span></span>
                <button type="button" className="w-9 h-9 rounded-full bg-[#2845D6] flex items-center justify-center text-white shadow-sm hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-[#2845D6]/40" title="Profil">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                </button>
              </div>
            </div>

            <div className="p-4 flex flex-col gap-4 flex-1 min-h-0 overflow-y-auto">
              {/* ROW: Overview (left) + Komposisi per PSM/Region/Estate (right) */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 w-full shrink-0">
              {/* LEFT: BAR CHART — Kebutuhan / Aktual per kategori */}
              {(() => {
                // 4 categories (Rambu Peringatan & Menara Pengawas dihilangkan)
                const biCats = [
                  { label: 'Kendaraan\nPatroli', kebutuhan: totKP.mrK + totKP.mdK, pedoman: Math.round((totKP.mrK + totKP.mdK) * 0.95), aktual: totKP.mrA + totKP.mdA },
                  { label: 'Pos Jaga',            kebutuhan: totPJ.uK+totPJ.aK+totPJ.pK+totPJ.fK+totPJ.eK+totPJ.bK, pedoman: Math.round((totPJ.uK+totPJ.aK+totPJ.pK+totPJ.fK+totPJ.eK+totPJ.bK)*0.92), aktual: totPJ.uA+totPJ.aA+totPJ.pA+totPJ.fA+totPJ.eA+totPJ.bA },
                  { label: 'Parit\nPengamanan',   kebutuhan: totPP.p6K+totPP.p4K+totPP.p2K, pedoman: Math.round((totPP.p6K+totPP.p4K+totPP.p2K)*0.90), aktual: totPP.p6A+totPP.p4A+totPP.p2A },
                  { label: 'Portal',              kebutuhan: totPor.k, pedoman: Math.round(totPor.k*0.95), aktual: totPor.a },
                ];
                const yMax2 = 100;
                const actPct  = biCats.map(c => c.kebutuhan===0?0:Math.round(c.aktual/c.kebutuhan*100));
                const bHov = hoveredBar !== null && hoveredBar >= 50 && hoveredBar < 54 ? hoveredBar - 50 : -1;

                return (
                  <div className="bg-white rounded-[14px] shadow-md flex flex-col min-w-0" style={{ boxShadow: '0 4px 20px rgba(40,69,214,0.10)', border: '1.5px solid #e8eeff' }}>
                    <div className="px-5 pt-4 pb-2 border-b border-gray-100">
                      <p className="font-bold text-[15px] text-gray-800">Ringkasan Infrastruktur Dasar</p>
                    </div>
                    <div className="flex-1 px-4 pt-3 pb-1 relative" style={{ height: 200 }} onMouseLeave={() => setHoveredBar(null)}>
                      <svg width="100%" height="100%" viewBox="0 0 680 200" preserveAspectRatio="xMidYMid meet" style={{ overflow: 'visible', display: 'block' }}>
                        {/* Y grid */}
                        {[0, 25, 50, 75, 100].map(v => {
                          const yScale = 160 / yMax2;
                          const y = 170 - v * yScale;
                          return (
                            <g key={v}>
                              <line x1="40" x2="660" y1={y} y2={y}
                                stroke={v === 100 ? "#FCA5A5" : "#f0f0f0"}
                                strokeWidth={v === 100 ? "1.5" : "1"}
                                strokeDasharray={v === 100 ? "6 3" : ""}/>
                              <text x="35" y={y + 3} textAnchor="end" fontSize="9" fill="#9CA3AF">{v}%</text>
                            </g>
                          );
                        })}
                        <line x1="40" x2="660" y1="170" y2="170" stroke="#e5e7eb" strokeWidth="1.5"/>

                        {biCats.map((cat, i) => {
                          const yScale = 160 / yMax2;
                          const bw = 36, grpW = 165, x0 = 58 + i * grpW;
                          const ah = actPct[i] * yScale;
                          const isHov = bHov === i;
                          const lines = cat.label.split('\n');
                          const pctVal = actPct[i];
                          return (
                            <g key={cat.label}>
                              <rect x={x0-6} y={5} width={bw*2+18} height={165} fill="transparent"
                                onMouseEnter={() => setHoveredBar(50+i)} style={{ cursor: 'pointer' }}/>
                              {isHov && <rect x={x0-6} y={7} width={bw*2+18} height={163} rx="6" fill="rgba(219,234,254,0.4)"/>}
                              {/* Kebutuhan dashed line at 100% */}
                              <line x1={x0-6} x2={x0+bw*2+12} y1={170-160} y2={170-160}
                                stroke="#EC1B23" strokeWidth="1.5" strokeDasharray="5 3" opacity="0.8"/>
                              {/* Aktual bar */}
                              <rect x={x0} y={170-ah} width={bw} height={ah} fill={isHov?"#1a32a8":"#2845D6"} rx="3"/>
                              {/* Angka aktual di atas bar */}
                              <text x={x0+bw/2} y={170-ah-4} textAnchor="middle" fontSize="10" fill="#374151" fontWeight="600">{pctVal}%</text>
                              {/* X label — multiline support */}
                              {lines.map((ln, li) => (
                                <text key={li} x={x0+bw/2} y={185 + li*11} textAnchor="middle" fontSize="9.5" fill="#374151" fontWeight="600">{ln}</text>
                              ))}
                            </g>
                          );
                        })}
                      </svg>

                      {/* Hover tooltip — seragam: Judul item, Aktual, Kebutuhan, Pencapaian % */}
                      {bHov >= 0 && (() => {
                        const cat = biCats[bHov];
                        const pct = cat.kebutuhan === 0 ? 100 : Math.round(cat.aktual / cat.kebutuhan * 100);
                        const leftPct = 8 + bHov * 23;
                        return (
                          <div className="absolute rounded-[10px] shadow-xl pointer-events-none z-20"
                            style={{ top: 8, left: `${Math.min(leftPct, 70)}%`,
                              backgroundColor: 'white', border: '1.5px solid #c7d7ff', padding: '10px 14px', minWidth: 178 }}>
                            <p className="font-bold text-[12px] text-gray-800 mb-2 pb-1.5 border-b border-gray-100">{cat.label.replace(/\n/g, ' ')}</p>
                            <div className="text-[10px] text-gray-600 mb-1">Aktual: <span className="font-semibold text-gray-800">{cat.aktual.toLocaleString()}</span></div>
                            <div className="text-[10px] text-gray-600 mb-1">Kebutuhan: <span className="font-semibold text-gray-800">{cat.kebutuhan.toLocaleString()}</span></div>
                            <div className="text-[10px] text-gray-600">Pencapaian: <span className="font-bold" style={{color:'#2845D6'}}>{pct}%</span></div>
                          </div>
                        );
                      })()}
                    </div>
                    <div className="px-4 pb-3 flex justify-center gap-6 border-t border-gray-100 pt-2">
                      <div className="flex items-center gap-1.5"><svg width="18" height="7"><line x1="0" y1="3.5" x2="18" y2="3.5" stroke="#EC1B23" strokeWidth="1.5" strokeDasharray="4 2"/></svg><span className="text-[10px] text-gray-500">Kebutuhan</span></div>
                      <div className="flex items-center gap-1.5"><div className="w-3.5 h-3 rounded-sm" style={{backgroundColor:'#2845D6'}}/><span className="text-[10px] text-gray-500">Aktual</span></div>
                    </div>
                  </div>
                );
              })()}

              {/* RIGHT: Komposisi per PSM / Region / Estate — dropdown kategori + stacked/single bars */}
              <div className="bg-white rounded-[14px] shadow-md flex flex-col min-w-0" style={{ boxShadow: '0 4px 16px rgba(40,69,214,0.10)', border: '1.5px solid #e8eeff' }}>
                <div className="px-4 pt-3 pb-2 border-b border-gray-100 flex items-center justify-between flex-wrap gap-2">
                  <p className="font-bold text-[14px] text-gray-800">Komposisi per {biPerLabel}</p>
                  <div className="flex items-center gap-2">
                    <div className="relative">
                      <select value={biCat} onChange={e => { setBasicInfraChartCategory(e.target.value as typeof basicInfraChartCategory); setBasicInfraChartSub('All'); }} className="h-[32px] pl-2.5 pr-7 rounded-lg border border-gray-200 bg-white text-[11px] font-medium appearance-none cursor-pointer hover:border-[#2845D6] focus:outline-none focus:ring-2 focus:ring-[#2845D6]/20 min-w-[140px]">
                        <option value="Kendaraan Patroli">Kendaraan Patroli</option>
                        <option value="Pos Jaga">Pos Jaga</option>
                        <option value="Parit Pengamanan">Parit Pengamanan</option>
                        <option value="Portal">Portal</option>
                      </select>
                      <span className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-gray-400"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6"/></svg></span>
                    </div>
                    {(biCat === 'Kendaraan Patroli' || biCat === 'Pos Jaga' || biCat === 'Parit Pengamanan') && (
                      <div className="relative">
                        <select value={biSub} onChange={e => setBasicInfraChartSub(e.target.value)} className="h-[32px] pl-2.5 pr-7 rounded-lg border border-gray-200 bg-white text-[11px] font-medium appearance-none cursor-pointer hover:border-[#2845D6] focus:outline-none focus:ring-2 focus:ring-[#2845D6]/20 min-w-[120px]">
                          <option value="All">Semua</option>
                          {biCat === 'Kendaraan Patroli' && <><option value="Mobil">Mobil</option><option value="Motor">Motor</option></>}
                          {biCat === 'Pos Jaga' && <><option value="Utama">Utama</option><option value="Akses">Akses</option><option value="Pringgan">Pringgan</option><option value="Fasilitas">Fasilitas</option><option value="Emplasmen">Emplasmen</option><option value="Bantu">Bantu</option></>}
                          {biCat === 'Parit Pengamanan' && <><option value="Parit 6">Parit 6</option><option value="Parit 4">Parit 4</option><option value="Parit 2">Parit 2</option></>}
                        </select>
                        <span className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-gray-400"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6"/></svg></span>
                      </div>
                    )}
                  </div>
                </div>
                <div className="flex-1 px-3 pt-2 pb-2 relative" style={{ minHeight: 180 }}>
                  <svg width="100%" height="100%" viewBox="0 0 420 200" preserveAspectRatio="xMidYMid meet" style={{ overflow: 'visible', display: 'block' }}>
                    {(() => {
                      const maxVal = Math.max(...biBarGroups.map(b => b.total), 1);
                      const W = 420, H = 200, padL = 44, padR = 16, padT = 12, padB = 28, cH = H - padT - padB, yScale = cH / maxVal, n = biBarGroups.length || 1, barW = Math.min(24, (W - padL - padR) / n * 0.6), gap = (W - padL - padR - barW * n) / (n + 1), xBar = (i: number) => padL + gap + i * (barW + gap), yP = (v: number) => padT + cH - v * yScale;
                      return (
                        <>
                          {[0, 0.25, 0.5, 0.75, 1].map((pct, i) => {
                            const v = maxVal * pct, y = yP(v);
                            return <g key={i}><line x1={padL} x2={W - padR} y1={y} y2={y} stroke="#f0f0f0" strokeWidth="1"/><text x={padL - 4} y={y + 3} textAnchor="end" fontSize="9" fill="#9CA3AF">{Math.round(v)}</text></g>;
                          })}
                          <line x1={padL} x2={W - padR} y1={padT + cH} y2={padT + cH} stroke="#e5e7eb" strokeWidth="1.5"/>
                          {biBarGroups.map((b, i) => {
                            const x0 = xBar(i);
                            if (biStacked && b.values.length > 0) {
                              const colors = biCat === 'Kendaraan Patroli' ? ['#2845D6', '#5b7aff'] : biCat === 'Pos Jaga' ? ['#2845D6', '#F97A00', '#005F02', '#7c3aed', '#0d9488', '#dc2626'] : ['#2845D6', '#F97A00', '#005F02'];
                              let acc = 0;
                              const barTop = yP(b.total);
                              return (
                                <g key={b.key}>
                                  {b.values.map((val, j) => {
                                    const h = (val / maxVal) * cH;
                                    const y = yP(acc + val);
                                    acc += val;
                                    return <rect key={j} x={x0} y={y} width={barW} height={h} fill={colors[j] ?? '#2845D6'} rx="2"/>;
                                  })}
                                  <text x={x0 + barW / 2} y={barTop - 4} textAnchor="middle" fontSize="10" fill="#374151" fontWeight="600">{b.total}</text>
                                  <text x={x0 + barW / 2} y={H - 8} textAnchor="middle" fontSize="9" fill="#6B7280" fontWeight="500">{b.label.length > 8 ? b.label.slice(0, 7) + '…' : b.label}</text>
                                </g>
                              );
                            }
                            const h = (b.total / maxVal) * cH;
                            return (
                              <g key={b.key}>
                                <rect x={x0} y={yP(b.total)} width={barW} height={h} fill="#2845D6" rx="4"/>
                                <text x={x0 + barW / 2} y={yP(b.total) - 4} textAnchor="middle" fontSize="10" fill="#374151" fontWeight="600">{b.total}</text>
                                <text x={x0 + barW / 2} y={H - 8} textAnchor="middle" fontSize="9" fill="#6B7280" fontWeight="500">{b.label.length > 8 ? b.label.slice(0, 7) + '…' : b.label}</text>
                              </g>
                            );
                          })}
                        </>
                      );
                    })()}
                  </svg>
                </div>
                {biStacked && biLegendItems.length > 0 && (
                  <div className="px-4 pb-2 flex justify-center flex-wrap gap-4 border-t border-gray-100 pt-2">
                    {biLegendItems.map((item, i) => (
                      <div key={i} className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-sm" style={{ backgroundColor: item.color }}/><span className="text-[9px] text-gray-600">Aktual {item.label}</span></div>
                    ))}
                  </div>
                )}
              </div>
              </div>

              {/* TABLE: title + History + Edit/Save (sticky toolbar) */}
              <div className="bg-white rounded-[14px] shadow-md flex flex-col flex-1 min-h-0">
                <div className="sticky top-0 z-30 flex items-center justify-between gap-4 px-4 py-3 border-b border-gray-200 bg-white rounded-t-[14px] shadow-sm">
                  <h2 className="font-bold text-[15px] text-gray-800">Tabel Rincian Infrastruktur Dasar</h2>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        const esc = (v: string | number) => (typeof v === 'string' && (v.includes(',') || v.includes('"') || v.includes('\n')) ? '"' + String(v).replace(/"/g, '""') + '"' : String(v));
                        const headers = ['PSM','Region','Estate','KP MR Pedoman','KP MR Kebutuhan','KP MR Aktual','KP MD Pedoman','KP MD Kebutuhan','KP MD Aktual','PJ Utama K','PJ Utama A','PJ Akses K','PJ Akses A','PJ Pringgan K','PJ Pringgan A','PJ Fasilitas K','PJ Fasilitas A','PJ Emplasmen K','PJ Emplasmen A','PJ Bantu K','PJ Bantu A','Parit 6 K','Parit 6 A','Parit 4 K','Parit 4 A','Parit 2 K','Parit 2 A','Portal Kebutuhan','Portal Aktual'];
                        const rows = groupedBI.map((row: any) => {
                          const bi = getBI(row);
                          return [row.psmName, row.regionName, row.estateName, bi.kpMR.pedoman, bi.kpMR.kebutuhan, bi.kpMR.aktual, bi.kpMD.pedoman, bi.kpMD.kebutuhan, bi.kpMD.aktual, bi.pjU.kebutuhan, bi.pjU.aktual, bi.pjA.kebutuhan, bi.pjA.aktual, bi.pjP.kebutuhan, bi.pjP.aktual, bi.pjF.kebutuhan, bi.pjF.aktual, bi.pjE.kebutuhan, bi.pjE.aktual, bi.pjB.kebutuhan, bi.pjB.aktual, bi.ppP6.kebutuhan, bi.ppP6.aktual, bi.ppP4.kebutuhan, bi.ppP4.aktual, bi.ppP2.kebutuhan, bi.ppP2.aktual, bi.por.kebutuhan, bi.por.aktual];
                        });
                        const csv = '\uFEFF' + headers.join(',') + '\n' + rows.map((row: (string|number)[]) => row.map(esc).join(',')).join('\n');
                        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
                        const a = document.createElement('a');
                        a.href = URL.createObjectURL(blob);
                        a.download = `rincian-infrastruktur-dasar-${new Date().toISOString().slice(0,10)}.csv`;
                        a.click();
                        URL.revokeObjectURL(a.href);
                      }}
                      className="h-[34px] px-3 rounded-lg border border-gray-200 bg-white text-[11px] font-semibold text-gray-700 hover:bg-gray-50 flex items-center gap-1.5"
                    >
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                      Export
                    </button>
                    <button type="button" onClick={() => setActivePage('basicinfra-history')} className="h-[34px] px-4 rounded-lg border border-gray-300 text-gray-700 text-[12px] font-medium hover:bg-gray-50 flex items-center gap-2">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                      Riwayat Perubahan
                    </button>
                    {!basicInfraEditMode ? (
                      <button type="button" onClick={() => setBasicInfraEditMode(true)} className="h-[34px] px-4 rounded-lg border border-[#2845D6] text-[#2845D6] text-[12px] font-semibold hover:bg-[#2845D6]/5">Ubah</button>
                    ) : (
                      <>
                        <button type="button" onClick={() => { setBasicInfraEditMode(false); setBasicInfraPatches({}); }} className="h-[34px] px-4 rounded-lg border border-gray-300 text-gray-700 text-[12px] font-medium hover:bg-gray-50">Batal</button>
                        <button type="button" onClick={() => setBasicInfraEditMode(false)} className="h-[34px] px-4 rounded-lg bg-[#2845D6] text-white text-[12px] font-semibold hover:opacity-90">Simpan</button>
                      </>
                    )}
                  </div>
                </div>
                <div className="overflow-x-auto">
                <table className="border-collapse" style={{ fontSize: 11, width: '100%' }}>
                  <thead className="sticky top-0 z-20">
                    {/* Row 1: Group headers — PSM/Region/Estate sticky left */}
                    <tr style={{ backgroundColor: '#1e3a8a' }}>
                      <th rowSpan={3} className="text-white text-[10px] font-bold px-2 py-2 border border-blue-700 text-center align-middle" style={{ minWidth: 52, position: 'sticky', left: 0, zIndex: 25, backgroundColor: '#1e3a8a', boxShadow: '2px 0 4px rgba(0,0,0,0.08)' }}>PSM</th>
                      <th rowSpan={3} className="text-white text-[10px] font-bold px-2 py-2 border border-blue-700 text-center align-middle" style={{ minWidth: 70, position: 'sticky', left: 52, zIndex: 25, backgroundColor: '#1e3a8a', boxShadow: '2px 0 4px rgba(0,0,0,0.08)' }}>Region</th>
                      <th rowSpan={3} className="text-white text-[10px] font-bold px-2 py-2 border border-blue-700 text-center align-middle" style={{ minWidth: 60, position: 'sticky', left: 122, zIndex: 25, backgroundColor: '#1e3a8a', boxShadow: '2px 0 4px rgba(0,0,0,0.08)' }}>Estate</th>
                      <th colSpan={6} className="text-white text-[10px] font-bold px-2 py-2 border border-blue-700 text-center">Kendaraan Patroli</th>
                      <th colSpan={12} className="text-white text-[10px] font-bold px-2 py-2 border border-blue-700 text-center">Pos Jaga</th>
                      <th colSpan={6} className="text-white text-[10px] font-bold px-2 py-2 border border-blue-700 text-center">Parit Pengamanan</th>
                      <th colSpan={2} className="text-white text-[10px] font-bold px-2 py-2 border border-blue-700 text-center">Portal</th>
                    </tr>
                    {/* Row 2: Sub-group */}
                    <tr style={{ backgroundColor: '#2845D6' }}>
                      <th colSpan={3} className="text-white text-[10px] font-semibold px-1 py-1.5 border border-blue-500 text-center">Mobil</th>
                      <th colSpan={3} className="text-white text-[10px] font-semibold px-1 py-1.5 border border-blue-500 text-center">Motor</th>
                      <th colSpan={2} className="text-white text-[10px] font-semibold px-1 py-1.5 border border-blue-500 text-center">Pos Utama</th>
                      <th colSpan={2} className="text-white text-[10px] font-semibold px-1 py-1.5 border border-blue-500 text-center">Pos Akses</th>
                      <th colSpan={2} className="text-white text-[10px] font-semibold px-1 py-1.5 border border-blue-500 text-center">Pos Pringgan</th>
                      <th colSpan={2} className="text-white text-[10px] font-semibold px-1 py-1.5 border border-blue-500 text-center">Pos Fasilitas</th>
                      <th colSpan={2} className="text-white text-[10px] font-semibold px-1 py-1.5 border border-blue-500 text-center">Pos Emplasmen</th>
                      <th colSpan={2} className="text-white text-[10px] font-semibold px-1 py-1.5 border border-blue-500 text-center">Pos Bantu</th>
                      <th colSpan={2} className="text-white text-[10px] font-semibold px-1 py-1.5 border border-blue-500 text-center">Parit 6</th>
                      <th colSpan={2} className="text-white text-[10px] font-semibold px-1 py-1.5 border border-blue-500 text-center">Parit 4</th>
                      <th colSpan={2} className="text-white text-[10px] font-semibold px-1 py-1.5 border border-blue-500 text-center">Parit 2</th>
                      <th rowSpan={2} className="text-white text-[10px] font-semibold px-1 py-1.5 border border-blue-500 text-center align-middle">Kebutuhan</th>
                      <th rowSpan={2} className="text-white text-[10px] font-semibold px-1 py-1.5 border border-blue-500 text-center align-middle">Aktual</th>
                    </tr>
                    {/* Row 3: Pedoman/Kebutuhan/Aktual leaf headers */}
                    <tr style={{ backgroundColor: '#3b5bdb' }}>
                      {/* Kendaraan Patroli: Mobil */}
                      <th className="text-white text-[9px] font-medium px-1 py-1 border border-blue-400 text-center" style={{minWidth:48}}>Pedoman</th>
                      <th className="text-white text-[9px] font-medium px-1 py-1 border border-blue-400 text-center" style={{minWidth:48}}>Kebutuhan</th>
                      <th className="text-white text-[9px] font-medium px-1 py-1 border border-blue-400 text-center" style={{minWidth:48}}>Aktual</th>
                      {/* Kendaraan Patroli: Motor */}
                      <th className="text-white text-[9px] font-medium px-1 py-1 border border-blue-400 text-center" style={{minWidth:48}}>Pedoman</th>
                      <th className="text-white text-[9px] font-medium px-1 py-1 border border-blue-400 text-center" style={{minWidth:48}}>Kebutuhan</th>
                      <th className="text-white text-[9px] font-medium px-1 py-1 border border-blue-400 text-center" style={{minWidth:48}}>Aktual</th>
                      {/* Pos Jaga — each sub: Kebutuhan + Aktual */}
                      {['Pos Utama','Pos Akses','Pos Pringgan','Pos Fasilitas','Pos Emplasmen','Pos Bantu'].map((_,i)=>(
                        [<th key={`pj${i}k`} className="text-white text-[9px] font-medium px-1 py-1 border border-blue-400 text-center" style={{minWidth:44}}>Kebutuhan</th>,
                         <th key={`pj${i}a`} className="text-white text-[9px] font-medium px-1 py-1 border border-blue-400 text-center" style={{minWidth:44}}>Aktual</th>]
                      ))}
                      {/* Parit Pengamanan: Parit6, Parit4, Parit2 — each: Kebutuhan + Aktual */}
                      {['Parit 6','Parit 4','Parit 2'].map((_,i)=>(
                        [<th key={`pp${i}k`} className="text-white text-[9px] font-medium px-1 py-1 border border-blue-400 text-center" style={{minWidth:44}}>Kebutuhan</th>,
                         <th key={`pp${i}a`} className="text-white text-[9px] font-medium px-1 py-1 border border-blue-400 text-center" style={{minWidth:44}}>Aktual</th>]
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {groupedBI.map((row:any, idx:number) => {
                      const bg = idx % 2 === 0 ? '#ffffff' : '#f8faff';
                      const pColor = row.psmPriority==='high'?'#EC1B23':row.psmPriority==='amber'?'#F97A00':'#005F02';
                      const bi = getBI(row);

                      const KC = (k: number, section: string, field: string) => {
                        if (basicInfraEditMode) return (<td key={`${section}-${field}`} className="px-1 py-1 text-center border border-gray-200"><input type="number" min={0} value={k} onChange={e => setBIPatch(row.estateCode, section, field, parseInt(e.target.value, 10) || 0)} className="w-full max-w-[48px] text-center text-[10px] border border-gray-200 rounded px-0.5 py-0.5" /></td>);
                        return <td key={`${section}-${field}`} className="px-1 py-2 text-center border border-gray-200 text-[10px] text-gray-400">{k}</td>;
                      };
                      const CC = (a: number, k: number, section: string, field: string) => {
                        if (basicInfraEditMode) return (<td key={`${section}-${field}`} className="px-1 py-1 text-center border border-gray-200"><input type="number" min={0} value={a} onChange={e => setBIPatch(row.estateCode, section, field, parseInt(e.target.value, 10) || 0)} className="w-full max-w-[48px] text-center text-[10px] border border-gray-200 rounded px-0.5 py-0.5" /></td>);
                        return (<td key={`${section}-${field}`} className="px-1 py-2 text-center border border-gray-200 text-[10px] font-bold" style={{ color: cellColor(a,k), backgroundColor: cellBg(a,k) !== 'transparent' ? cellBg(a,k) : 'inherit' }}>{a}</td>);
                      };

                      return (
                        <tr key={`${row.estateCode}-${idx}`} style={{ backgroundColor: bg, borderBottom: '1px solid #e5e7eb' }}>
                          {row.showPSM && (
                            <td rowSpan={row.psmRowspan} className="text-center align-middle border border-gray-200 font-bold text-[11px]"
                              style={{ backgroundColor: '#EBF1FC', borderLeft: `4px solid ${pColor}`, padding: '6px 8px', position: 'sticky', left: 0, zIndex: 15, boxShadow: '2px 0 4px rgba(0,0,0,0.06)' }}>
                              {row.psmName}
                            </td>
                          )}
                          {row.showRegion && (
                            <td rowSpan={row.regionRowspan} className="text-center align-middle border border-gray-200 text-[10px] font-semibold"
                              style={{ backgroundColor: '#f0f5ff', padding: '6px 8px', position: 'sticky', left: 52, zIndex: 15, boxShadow: '2px 0 4px rgba(0,0,0,0.06)' }}>
                              {row.regionName}
                            </td>
                          )}
                          <td className="px-2 py-2 text-center border border-gray-200 text-[10px] font-medium text-gray-700" style={{ position: 'sticky', left: 122, zIndex: 15, backgroundColor: bg, boxShadow: '2px 0 4px rgba(0,0,0,0.06)' }}>{row.estateName}</td>
                          {KC(bi.kpMR.pedoman, 'kpMR', 'pedoman')}{KC(bi.kpMR.kebutuhan, 'kpMR', 'kebutuhan')}{CC(bi.kpMR.aktual, bi.kpMR.kebutuhan, 'kpMR', 'aktual')}
                          {KC(bi.kpMD.pedoman, 'kpMD', 'pedoman')}{KC(bi.kpMD.kebutuhan, 'kpMD', 'kebutuhan')}{CC(bi.kpMD.aktual, bi.kpMD.kebutuhan, 'kpMD', 'aktual')}
                          {KC(bi.pjU.kebutuhan, 'pjU', 'kebutuhan')}{CC(bi.pjU.aktual, bi.pjU.kebutuhan, 'pjU', 'aktual')}
                          {KC(bi.pjA.kebutuhan, 'pjA', 'kebutuhan')}{CC(bi.pjA.aktual, bi.pjA.kebutuhan, 'pjA', 'aktual')}
                          {KC(bi.pjP.kebutuhan, 'pjP', 'kebutuhan')}{CC(bi.pjP.aktual, bi.pjP.kebutuhan, 'pjP', 'aktual')}
                          {KC(bi.pjF.kebutuhan, 'pjF', 'kebutuhan')}{CC(bi.pjF.aktual, bi.pjF.kebutuhan, 'pjF', 'aktual')}
                          {KC(bi.pjE.kebutuhan, 'pjE', 'kebutuhan')}{CC(bi.pjE.aktual, bi.pjE.kebutuhan, 'pjE', 'aktual')}
                          {KC(bi.pjB.kebutuhan, 'pjB', 'kebutuhan')}{CC(bi.pjB.aktual, bi.pjB.kebutuhan, 'pjB', 'aktual')}
                          {KC(bi.ppP6.kebutuhan, 'ppP6', 'kebutuhan')}{CC(bi.ppP6.aktual, bi.ppP6.kebutuhan, 'ppP6', 'aktual')}
                          {KC(bi.ppP4.kebutuhan, 'ppP4', 'kebutuhan')}{CC(bi.ppP4.aktual, bi.ppP4.kebutuhan, 'ppP4', 'aktual')}
                          {KC(bi.ppP2.kebutuhan, 'ppP2', 'kebutuhan')}{CC(bi.ppP2.aktual, bi.ppP2.kebutuhan, 'ppP2', 'aktual')}
                          {KC(bi.por.kebutuhan, 'por', 'kebutuhan')}{CC(bi.por.aktual, bi.por.kebutuhan, 'por', 'aktual')}
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
                </div>
              </div>

            </div>
          </div>
        );
      })()}

      {/* BASIC INFRA — Riwayat Perubahan */}
      {activePage === 'basicinfra-history' && (() => {
        const PL = 213;
        const dummyBILogs = [
          { id: 1, waktu: '08/03/2026 15:10', user: 'psm1', aksi: 'Mengubah Kendaraan Patroli Mobil Estate ADPE dari 1 menjadi 2' },
          { id: 2, waktu: '08/03/2026 14:00', user: 'admin.region', aksi: 'Menyimpan perubahan data Infrastruktur Dasar untuk Region JAMBI 1' },
          { id: 3, waktu: '07/03/2026 17:20', user: 'psm2', aksi: 'Mengubah Pos Jaga Utama Estate BINE dari 0 menjadi 1' },
        ];
        return (
          <div className="absolute flex flex-col" style={{ left: PL, right: 0, top: 0, bottom: 0, backgroundColor: '#f8f9fc', zIndex: 5, overflow: 'hidden' }}>
            <div className="bg-white border-b border-gray-200 shrink-0 flex items-center px-4 gap-4" style={{ minHeight: 56, height: 56 }}>
              <button onClick={() => setActivePage('basicinfra')} className="flex items-center gap-2 h-[36px] pl-2.5 pr-3 rounded-lg text-white text-[12px] font-medium transition-colors hover:opacity-90" style={{ backgroundColor: '#2845D6', boxShadow: '0 1px 2px rgba(0,0,0,0.06)' }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
                Detail Infrastruktur Dasar
              </button>
              <span className="text-[15px] font-bold text-gray-800">Riwayat Perubahan Infrastruktur Dasar</span>
            </div>
            <div className="p-4 flex-1 min-h-0 overflow-y-auto">
              <div className="bg-white rounded-[14px] shadow-md overflow-hidden max-w-4xl">
                <div className="px-5 py-4 border-b border-gray-100">
                  <p className="font-bold text-[15px] text-gray-800">Log perubahan data oleh PIC</p>
                  <p className="text-[12px] text-gray-500 mt-0.5">Siapa dan kapan terakhir mengubah data Infrastruktur Dasar.</p>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse" style={{ fontSize: 12 }}>
                    <thead><tr style={{ backgroundColor: '#2845D6' }}>
                      <th className="text-left text-[11px] text-white font-semibold px-4 py-3">Waktu</th>
                      <th className="text-left text-[11px] text-white font-semibold px-4 py-3">User</th>
                      <th className="text-left text-[11px] text-white font-semibold px-4 py-3">Aksi</th>
                    </tr></thead>
                    <tbody>
                      {dummyBILogs.map((log, i) => (
                        <tr key={log.id} style={{ backgroundColor: i % 2 === 0 ? '#fff' : '#f9fafb', borderBottom: '1px solid #f3f4f6' }}>
                          <td className="px-4 py-3 text-[12px] text-gray-600">{log.waktu}</td>
                          <td className="px-4 py-3 text-[12px] font-medium text-gray-800">{log.user}</td>
                          <td className="px-4 py-3 text-[12px] text-gray-700">{log.aksi}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        );
      })()}

      {/* ══════════════════════════════════════════════════════════════
          TECH INFRASTRUCTURE DETAIL PAGE
      ══════════════════════════════════════════════════════════════ */}
      {activePage === 'techinfra' && (() => {
        const PL = 213;

        // ── DATA per estate — CCTV & Drone
        const tiData = hierarchicalData.map(psm => ({
          ...psm,
          regions: psm.regions.map(region => ({
            ...region,
            estates: region.estates.map(estate => {
              const p = estate.priority;
              // CCTV: kebutuhan fixed, aktual by priority
              const cctvKeb = 4;
              const cctvAkt = p === 'high' ? 2 : p === 'amber' ? 3 : 4;
              // Drone: kebutuhan fixed, aktual by priority
              const droneKeb = 1;
              const droneAkt = p === 'high' ? 0 : p === 'amber' ? 1 : 1;
              const patch = techInfraPatches[estate.code] || {};
              const ti = {
                cctv: {
                  kebutuhan: patch.cctv?.kebutuhan ?? cctvKeb,
                  aktual: patch.cctv?.aktual ?? cctvAkt,
                },
                drone: {
                  kebutuhan: patch.drone?.kebutuhan ?? droneKeb,
                  aktual: patch.drone?.aktual ?? droneAkt,
                },
              };
              return {
                ...estate,
                ti,
              };
            })
          }))
        }));

        const allTIRows: any[] = [];
        tiData.forEach(psm => psm.regions.forEach(region => region.estates.forEach(estate => {
          allTIRows.push({
            psmName: psm.name, psmCode: psm.code, psmPriority: psm.priority,
            regionName: region.name, regionCode: region.code,
            estateName: estate.name, estateCode: estate.code,
            priority: estate.priority, ti: estate.ti
          });
        })));

        const filteredTIRows = allTIRows.filter((r: any) => {
          if (selectedEstate) return r.estateCode === selectedEstate;
          if (selectedRegion) return r.regionCode === selectedRegion;
          if (selectedPSM)    return r.psmCode === selectedPSM;
          return true;
        });

        const groupedTI = filteredTIRows.map((r: any, idx: number, arr: any[]) => {
          const showPSM    = idx === 0 || arr[idx-1].psmCode !== r.psmCode;
          const showRegion = idx === 0 || arr[idx-1].regionCode !== r.regionCode || arr[idx-1].psmCode !== r.psmCode;
          const psmRowspan    = showPSM    ? arr.filter((x:any) => x.psmCode === r.psmCode).length : 0;
          const regionRowspan = showRegion ? arr.filter((x:any) => x.regionCode === r.regionCode && x.psmCode === r.psmCode).length : 0;
          return { ...r, psmRowspan, regionRowspan, showPSM, showRegion };
        });

        // Totals for chart
        const totCCTV  = { k: filteredTIRows.reduce((s:number,r:any)=>s+r.ti.cctv.kebutuhan,0),  a: filteredTIRows.reduce((s:number,r:any)=>s+r.ti.cctv.aktual,0) };
        const totDrone = { k: filteredTIRows.reduce((s:number,r:any)=>s+r.ti.drone.kebutuhan,0), a: filteredTIRows.reduce((s:number,r:any)=>s+r.ti.drone.aktual,0) };

        const tiCats = [
          { label: 'CCTV',  kebutuhan: totCCTV.k,  aktual: totCCTV.a  },
          { label: 'Drone Security', kebutuhan: totDrone.k,  aktual: totDrone.a },
        ].map(t => ({ ...t, actualPct: t.kebutuhan > 0 ? Math.min(100, Math.round((t.aktual / t.kebutuhan) * 100)) : 0 }));

        const cellCol = (a:number,k:number) => a>=k?'#005F02':a>=k*0.85?'#D97706':'#EC1B23';
        const cellBgTI= (a:number,k:number) => a>=k?'transparent':a>=k*0.85?'#FFFBEB':'#FEF2F2';
        const bHovTI  = hoveredBar !== null && hoveredBar >= 60 && hoveredBar < 62 ? hoveredBar - 60 : -1;

        let rowsForTIChart = allTIRows;
        if (selectedEstate) rowsForTIChart = allTIRows.filter((r: any) => r.estateCode === selectedEstate);
        else if (selectedRegion) rowsForTIChart = allTIRows.filter((r: any) => r.regionCode === selectedRegion);
        else if (selectedPSM) rowsForTIChart = allTIRows.filter((r: any) => r.psmCode === selectedPSM);
        const tiPerLabel = selectedRegion ? 'Estate' : selectedPSM ? 'Region' : 'PSM';
        const tiKeyFn = selectedRegion ? (r: any) => r.estateCode : selectedPSM ? (r: any) => r.regionCode : (r: any) => r.psmCode;
        const tiLabelFn = selectedRegion ? (r: any) => r.estateName : selectedPSM ? (r: any) => r.regionName : (r: any) => r.psmName;
        const tiBarGroupsMap = new Map<string, { label: string; value: number }>();
        const tiCat = techInfraChartCategory;
        rowsForTIChart.forEach((r: any) => {
          const key = tiKeyFn(r);
          const value = tiCat === 'CCTV' ? r.ti.cctv.aktual : r.ti.drone.aktual;
          const cur = tiBarGroupsMap.get(key);
          if (!cur) tiBarGroupsMap.set(key, { label: tiLabelFn(r), value });
          else cur.value += value;
        });
        const tiBarGroups = Array.from(tiBarGroupsMap.entries()).map(([key, v]) => ({ key, label: v.label, value: v.value }));

        return (
          <div className="absolute flex flex-col" style={{ left: PL, right: 0, top: 0, bottom: 0, backgroundColor: '#f8f9fc', zIndex: 5, overflow: 'hidden' }}>
            <div className="bg-white border-b border-gray-200 shrink-0 flex items-center px-4 gap-4" style={{ minHeight: 56, height: 56 }}>
              <button onClick={() => setActivePage('profiling')} className="flex items-center gap-2 h-[36px] pl-2.5 pr-3 rounded-lg text-white text-[12px] font-medium transition-colors hover:opacity-90" style={{ backgroundColor: '#005F02', boxShadow: '0 1px 2px rgba(0,0,0,0.06)' }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
                Profil
              </button>
              <span className="text-[15px] font-bold text-gray-800">Detail Infrastruktur Teknologi</span>
              <div className="flex items-center gap-2">
                {[
                  { value: selectedPSM, placeholder: 'SEMUA PSM', options: psmOptions.map((p:any)=>({code:p.code,name:p.name})), onChange: (v:string)=>{setSelectedPSM(v);setSelectedRegion('');setSelectedEstate('');} },
                  { value: selectedRegion, placeholder: 'SEMUA REGION', options: regionOptions.map((r:any)=>({code:r.code,name:r.name})), onChange: (v:string)=>{setSelectedRegion(v);setSelectedEstate('');if(v&&!selectedPSM){const p=hierarchicalData.find((p:any)=>p.regions.some((rr:any)=>rr.code===v));if(p)setSelectedPSM(p.code);}} },
                  { value: selectedEstate, placeholder: 'SEMUA ESTATE', options: estateOptions.map((e:any)=>({code:e.code,name:e.name})), onChange: (v:string)=>{setSelectedEstate(v);if(v)hierarchicalData.forEach((p:any)=>p.regions.forEach((r:any)=>{if(r.estates.some((e:any)=>e.code===v)){if(!selectedPSM)setSelectedPSM(p.code);if(!selectedRegion)setSelectedRegion(r.code);}}));} },
                ].map((dd:any) => (
                  <div key={dd.placeholder} className="relative">
                    <select value={dd.value} onChange={e=>dd.onChange(e.target.value)} className="h-[36px] pl-3 pr-8 rounded-lg border border-gray-200 bg-white text-[12px] text-gray-700 font-medium appearance-none cursor-pointer hover:border-[#005F02] focus:outline-none focus:ring-2 focus:ring-[#005F02]/20 min-w-[140px]">
                      <option value="">{dd.placeholder}</option>
                      {dd.options.map((o:any)=><option key={o.code} value={o.code}>{o.name}</option>)}
                    </select>
                    <span className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6"/></svg></span>
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-2">
                <select value={selectedYear} onChange={e=>setSelectedYear(Number(e.target.value))} className="h-[36px] pl-2.5 pr-7 rounded-lg border border-gray-200 bg-white text-[12px] text-gray-700 appearance-none cursor-pointer" style={{ width: 76 }}>{years.map((y:any)=><option key={y} value={y}>{y}</option>)}</select>
                <select value={selectedMonth} onChange={e=>setSelectedMonth(Number(e.target.value))} className="h-[36px] pl-2.5 pr-7 rounded-lg border border-gray-200 bg-white text-[12px] text-gray-700 appearance-none cursor-pointer" style={{ width: 64 }}>{monthNames.map((m:any,i:number)=><option key={m} value={i+1}>{m}</option>)}</select>
              </div>
              <div className="flex-1" />
              <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
                <span className="text-[13px] text-gray-600 font-medium">Selamat datang, <span className="text-gray-900">{selectedEstate || selectedRegion || selectedPSM || 'Dashboard'}</span></span>
                <button type="button" className="w-9 h-9 rounded-full bg-[#005F02] flex items-center justify-center text-white shadow-sm hover:opacity-90" title="Profil">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                </button>
              </div>
            </div>

            <div className="p-4 flex flex-col gap-4 flex-1 min-h-0 overflow-y-auto">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 w-full shrink-0">
              {/* LEFT: Infrastruktur Teknologi — speedometer seperti di overview */}
              <div className="bg-white rounded-[14px] shadow-md flex flex-col min-w-0" style={{ boxShadow: '0 4px 20px rgba(0,95,2,0.10)', border: '1.5px solid #bbf7d0' }}>
                <div className="px-5 pt-4 pb-2 border-b border-gray-100">
                  <p className="font-bold text-[15px] text-gray-800">Infrastruktur Teknologi</p>
                </div>
                <div className="px-4 pt-3 pb-2 relative flex items-center justify-center" style={{ minHeight: 160 }} onMouseLeave={() => setHoveredBar(null)}>
                  <svg width="100%" viewBox="0 0 560 100" preserveAspectRatio="xMidYMid meet" style={{ overflow: 'visible' }}>
                    {tiCats.map((item, i) => {
                      const cx = 140 + i * 280;
                      const cy = 50;
                      const r = 44;
                      const actual = Math.min(100, item.actualPct);
                      const gaugeColor = actual > 80 ? '#22c55e' : actual >= 60 ? '#d97706' : '#dc2626';
                      const numSegments = 36;
                      const segAngle = Math.PI / numSegments;
                      const strokeW = 12;
                      const needleLen = r - strokeW * 0.6;
                      const needleAngle = Math.PI + (actual / 100) * Math.PI;
                      const needleX = cx + needleLen * Math.cos(needleAngle);
                      const needleY = cy + needleLen * Math.sin(needleAngle);
                      const angleNorm = Math.atan2(needleY - cy, needleX - cx);
                      const back = 6;
                      const hw = 4;
                      const backX = needleX - back * Math.cos(angleNorm);
                      const backY = needleY - back * Math.sin(angleNorm);
                      const perpX = -Math.sin(angleNorm) * hw;
                      const perpY = Math.cos(angleNorm) * hw;
                      const needlePath = `M ${cx} ${cy} L ${needleX} ${needleY} L ${backX + perpX} ${backY + perpY} L ${backX - perpX} ${backY - perpY} Z`;
                      return (
                        <g key={item.label} onMouseEnter={() => setHoveredBar(60 + i)} style={{ cursor: 'pointer' }}>
                          {Array.from({ length: numSegments }).map((_, segIdx) => {
                            const startA = Math.PI + segIdx * segAngle;
                            const endA = Math.PI + (segIdx + 1) * segAngle;
                            const filled = (segIdx + 0.5) / numSegments <= actual / 100;
                            const x1 = cx + r * Math.cos(startA);
                            const y1 = cy + r * Math.sin(startA);
                            const x2 = cx + r * Math.cos(endA);
                            const y2 = cy + r * Math.sin(endA);
                            const pathSeg = `M ${x1} ${y1} A ${r} ${r} 0 0 0 ${x2} ${y2}`;
                            return (
                              <path key={segIdx} d={pathSeg} fill="none"
                                stroke={filled ? gaugeColor : '#9ca3af'}
                                strokeWidth={strokeW} strokeLinecap="round"/>
                            );
                          })}
                          <path d={needlePath} fill="#1e293b" stroke="#0f172a" strokeWidth="1"/>
                          <circle cx={cx} cy={cy} r="6" fill="#1e293b" stroke="#0f172a" strokeWidth="1"/>
                          <text x={cx} y={cy + 36} textAnchor="middle" fontSize="13" fontWeight="800" fill={gaugeColor}>{actual}%</text>
                          <text x={cx} y={cy + 48} textAnchor="middle" fontSize="10" fontWeight="700" fill="#374151">{item.label}</text>
                        </g>
                      );
                    })}
                  </svg>
                  {bHovTI >= 0 && (() => {
                    const item = tiCats[bHovTI];
                    const isLeft = bHovTI === 0;
                    return (
                      <div className="absolute rounded-[8px] shadow-sm border border-gray-200 pointer-events-none z-20"
                        style={{
                          top: 8,
                          left: isLeft ? '20%' : undefined,
                          right: isLeft ? undefined : '20%',
                          transform: isLeft ? 'translateX(-50%)' : 'translateX(50%)',
                          backgroundColor: 'white', padding: '9px 12px', minWidth: 148
                        }}>
                        <p className="font-bold text-[12px] text-gray-800 mb-1.5 pb-1.5 border-b border-gray-100">{item.label}</p>
                        <div className="flex justify-between gap-3 mb-1.5">
                          <span className="text-[10px] text-gray-500">Aktual</span>
                          <span className="text-[11px] font-bold" style={{ color: '#005F02' }}>{item.aktual}</span>
                        </div>
                        <div className="flex justify-between gap-3 mb-1.5">
                          <span className="text-[10px] text-gray-500">Kebutuhan</span>
                          <span className="text-[11px] font-semibold text-red-500">{item.kebutuhan}</span>
                        </div>
                        <div className="flex justify-between gap-3">
                          <span className="text-[10px] text-gray-500">Pencapaian</span>
                          <span className="text-[11px] font-bold text-[#2845D6]">{item.actualPct}%</span>
                        </div>
                      </div>
                    );
                  })()}
                </div>
                <div className="flex gap-4 justify-center pb-3 pt-1">
                  <div className="flex items-center gap-1"><svg width="16" height="7"><line x1="0" y1="3.5" x2="16" y2="3.5" stroke="#EC1B23" strokeWidth="1.5" strokeDasharray="4 2"/></svg><span className="text-[9px] text-gray-500">Kebutuhan</span></div>
                  <div className="flex items-center gap-1"><div className="w-3 h-2.5 rounded-sm" style={{ backgroundColor: '#005F02' }}/><span className="text-[9px] text-gray-500">Aktual</span></div>
                </div>
              </div>

              {/* RIGHT: Komposisi Aktual (per PSM/Region/Estate) */}
              <div className="bg-white rounded-[14px] shadow-md flex flex-col min-w-0" style={{ boxShadow: '0 4px 20px rgba(0,95,2,0.10)', border: '1.5px solid #bbf7d0' }}>
                <div className="px-5 pt-4 pb-2 border-b border-gray-100 flex items-center justify-between gap-3">
                  <p className="font-bold text-[15px] text-gray-800">Komposisi Aktual</p>
                  <select value={techInfraChartCategory} onChange={e=>setTechInfraChartCategory(e.target.value as 'CCTV'|'Drone')} className="h-[34px] pl-3 pr-8 rounded-lg border border-gray-200 bg-white text-[12px] font-medium text-gray-700 appearance-none cursor-pointer hover:border-[#005F02] focus:outline-none focus:ring-2 focus:ring-[#005F02]/20">
                    <option value="CCTV">CCTV</option>
                    <option value="Drone">Drone</option>
                  </select>
                </div>
                <div className="p-4 flex-1 min-h-[200px]">
                  {tiBarGroups.length === 0 ? (
                    <p className="text-[12px] text-gray-500">Tidak ada data.</p>
                  ) : (
                    <div className="overflow-x-auto">
                      <svg width="100%" height={Math.max(120, tiBarGroups.length * 32)} viewBox={`0 0 400 ${Math.max(120, tiBarGroups.length * 32)}`} preserveAspectRatio="xMidYMid meet" style={{ minHeight: Math.max(120, tiBarGroups.length * 32) }}>
                        {tiBarGroups.map((g, i) => {
                          const maxV = Math.max(1, ...tiBarGroups.map(x=>x.value));
                          const w = maxV > 0 ? (g.value / maxV) * 280 : 0;
                          const y = 12 + i * 32;
                          return (
                            <g key={g.key}>
                              <text x="0" y={y + 20} textAnchor="start" fontSize="11" fill="#374151" style={{ fontWeight: 600 }}>{g.label}</text>
                              <rect x="120" y={y} width="280" height="22" rx="4" fill="#e5e7eb"/>
                              <rect x="120" y={y} width={w} height="22" rx="4" fill="#005F02"/>
                              <text x={120 + w + 6} y={y + 15} fontSize="10" fill="#374151" fontWeight="600">{g.value}</text>
                            </g>
                          );
                        })}
                      </svg>
                    </div>
                  )}
                </div>
              </div>
              </div>

              {/* TABLE CARD + STICKY TOOLBAR */}
              <div className="bg-white rounded-[14px] shadow-md flex flex-col overflow-hidden shrink-0" style={{ boxShadow: '0 4px 20px rgba(0,95,2,0.10)', border: '1.5px solid #e5e7eb' }}>
                <div className="sticky top-0 z-25 flex items-center justify-between gap-4 px-4 py-3 border-b border-gray-200 bg-white shrink-0">
                  <span className="font-bold text-[15px] text-gray-800">Tabel Rincian Infrastruktur Teknologi</span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        const headers = ['PSM', 'Region', 'Estate', 'Drone Kebutuhan', 'Drone Aktual', 'CCTV Kebutuhan', 'CCTV Aktual'];
                        const rows = filteredTIRows.map((r: any) => [r.psmName, r.regionName, r.estateName, r.ti.drone.kebutuhan, r.ti.drone.aktual, r.ti.cctv.kebutuhan, r.ti.cctv.aktual]);
                        const escapeCsv = (val: string | number) => typeof val === 'string' && (val.includes(',') || val.includes('"')) ? '"' + String(val).split('"').join('""') + '"' : val;
                        const csv = [headers.join(','), ...rows.map((row: (string|number)[]) => row.map(escapeCsv).join(','))].join('\n');
                        const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
                        const url = URL.createObjectURL(blob);
                        const a = document.createElement('a');
                        a.href = url;
                        a.download = `Infrastruktur_Teknologi_${new Date().toISOString().slice(0, 10)}.csv`;
                        a.click();
                        URL.revokeObjectURL(url);
                      }}
                      className="h-[36px] px-4 rounded-lg border border-gray-300 bg-white text-[12px] font-medium text-gray-700 hover:bg-gray-50 flex items-center gap-1.5"
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                      Export Excel
                    </button>
                    <button onClick={()=>setActivePage('techinfra-history')} className="h-[36px] px-4 rounded-lg border border-gray-300 bg-white text-[12px] font-medium text-gray-700 hover:bg-gray-50">Riwayat Perubahan</button>
                    {!techInfraEditMode ? (
                      <button onClick={()=>setTechInfraEditMode(true)} className="h-[36px] px-4 rounded-lg text-white text-[12px] font-medium" style={{ backgroundColor: '#005F02' }}>Ubah</button>
                    ) : (
                      <>
                        <button
                          onClick={() => { setTechInfraPatches({}); setTechInfraEditMode(false); }}
                          className="h-[36px] px-4 rounded-lg border border-gray-300 bg-white text-[12px] font-medium text-gray-700"
                        >
                          Batal
                        </button>
                        <button
                          onClick={() => { setTechInfraEditMode(false); }}
                          className="h-[36px] px-4 rounded-lg text-white text-[12px] font-medium"
                          style={{ backgroundColor: '#005F02' }}
                        >
                          Simpan
                        </button>
                      </>
                    )}
                  </div>
                </div>
                <div className="overflow-x-auto">
                <table className="border-collapse" style={{ fontSize: 11, width: '100%' }}>
                  <thead className="sticky top-0 z-20">
                    <tr style={{ backgroundColor: '#1e3a8a' }}>
                      <th rowSpan={2} className="text-white text-[10px] font-bold px-3 py-3 border border-blue-700 text-center align-middle" style={{ minWidth: 65, position: 'sticky', left: 0, zIndex: 25, backgroundColor: '#1e3a8a', boxShadow: '2px 0 4px rgba(0,0,0,0.08)' }}>PSM</th>
                      <th rowSpan={2} className="text-white text-[10px] font-bold px-3 py-3 border border-blue-700 text-center align-middle" style={{ minWidth: 90, position: 'sticky', left: 65, zIndex: 25, backgroundColor: '#1e3a8a', boxShadow: '2px 0 4px rgba(0,0,0,0.08)' }}>Region</th>
                      <th rowSpan={2} className="text-white text-[10px] font-bold px-3 py-3 border border-blue-700 text-center align-middle" style={{ minWidth: 75, position: 'sticky', left: 155, zIndex: 25, backgroundColor: '#1e3a8a', boxShadow: '2px 0 4px rgba(0,0,0,0.08)' }}>Estate</th>
                      <th colSpan={2} className="text-white text-[11px] font-bold px-3 py-2 border border-blue-700 text-center">Drone</th>
                      <th colSpan={2} className="text-white text-[11px] font-bold px-3 py-2 border border-blue-700 text-center">CCTV</th>
                    </tr>
                    <tr style={{ backgroundColor: '#2845D6' }}>
                      {['Kebutuhan','Aktual','Kebutuhan','Aktual'].map((h,i)=>(
                        <th key={i} className="text-white text-[10px] font-semibold px-3 py-2 border border-blue-400 text-center" style={{ minWidth: 90 }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {groupedTI.map((row: any, idx: number) => {
                      const bg = idx % 2 === 0 ? '#ffffff' : '#f8faff';
                      const pColor = row.psmPriority==='high'?'#EC1B23':row.psmPriority==='amber'?'#F97A00':'#005F02';
                      const ti = row.ti;

                      const setTIPatch = (
                        estateCode: string,
                        device: 'drone' | 'cctv',
                        field: 'kebutuhan' | 'aktual',
                        value: number,
                      ) => {
                        setTechInfraPatches(prev => ({
                          ...prev,
                          [estateCode]: {
                            drone: {
                              ...(prev[estateCode]?.drone ?? {}),
                              ...(device === 'drone' ? { [field]: value } : {}),
                            },
                            cctv: {
                              ...(prev[estateCode]?.cctv ?? {}),
                              ...(device === 'cctv' ? { [field]: value } : {}),
                            },
                          },
                        }));
                      };

                      const CC = (device: 'drone' | 'cctv', a:number, k:number) => (
                        <td className="px-3 py-2.5 text-center border border-gray-200 text-[11px] font-bold"
                          style={{ color: cellCol(a,k), backgroundColor: cellBgTI(a,k) !== 'transparent' ? cellBgTI(a,k) : 'inherit' }}>
                          {techInfraEditMode ? (
                            <input
                              type="number"
                              min={0}
                              value={a}
                              onChange={e => setTIPatch(row.estateCode, device, 'aktual', Number(e.target.value) || 0)}
                              className="w-full max-w-[60px] text-center text-[11px] border border-gray-300 rounded px-1 py-0.5"
                            />
                          ) : (
                            a
                          )}
                        </td>
                      );
                      const KC = (device: 'drone' | 'cctv', k:number) => (
                        <td className="px-3 py-2.5 text-center border border-gray-200 text-[11px] text-gray-400">
                          {techInfraEditMode ? (
                            <input
                              type="number"
                              min={0}
                              value={k}
                              onChange={e => setTIPatch(row.estateCode, device, 'kebutuhan', Number(e.target.value) || 0)}
                              className="w-full max-w-[60px] text-center text-[11px] border border-gray-300 rounded px-1 py-0.5"
                            />
                          ) : (
                            k
                          )}
                        </td>
                      );

                      return (
                        <tr key={`${row.estateCode}-${idx}`} style={{ backgroundColor: bg, borderBottom: '1px solid #e5e7eb' }}>
                          {row.showPSM && (
                            <td rowSpan={row.psmRowspan} className="text-center align-middle border border-gray-200 font-bold text-[12px]"
                              style={{ backgroundColor: '#EBF1FC', borderLeft: `4px solid ${pColor}`, padding: '8px 12px', position: 'sticky', left: 0, zIndex: 15, boxShadow: '2px 0 4px rgba(0,0,0,0.06)' }}>
                              {row.psmName}
                            </td>
                          )}
                          {row.showRegion && (
                            <td rowSpan={row.regionRowspan} className="text-center align-middle border border-gray-200 text-[11px] font-semibold"
                              style={{ backgroundColor: '#f0f5ff', padding: '8px 10px', position: 'sticky', left: 65, zIndex: 15, boxShadow: '2px 0 4px rgba(0,0,0,0.06)' }}>
                              {row.regionName}
                            </td>
                          )}
                          <td className="px-3 py-2.5 text-center border border-gray-200 text-[11px] font-medium text-gray-700" style={{ position: 'sticky', left: 155, zIndex: 15, backgroundColor: bg, boxShadow: '2px 0 4px rgba(0,0,0,0.06)' }}>{row.estateName}</td>
                          {/* Drone */}
                          {KC('drone', ti.drone.kebutuhan)}{CC('drone', ti.drone.aktual, ti.drone.kebutuhan)}
                          {/* CCTV */}
                          {KC('cctv', ti.cctv.kebutuhan)}{CC('cctv', ti.cctv.aktual, ti.cctv.kebutuhan)}
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
                </div>
              </div>

            </div>
          </div>
        );
      })()}

      {activePage === 'techinfra-history' && (() => {
        const PL = 213;
        const dummyTILogs = [
          { id: 1, waktu: '08/03/2026 16:00', user: 'psm1', aksi: 'Mengubah CCTV Aktual Estate ADPE dari 12 menjadi 14' },
          { id: 2, waktu: '08/03/2026 15:30', user: 'admin.region', aksi: 'Menyimpan perubahan data Infrastruktur Teknologi untuk Region JAMBI 1' },
          { id: 3, waktu: '07/03/2026 18:00', user: 'psm2', aksi: 'Mengubah Drone Aktual Estate BINE dari 2 menjadi 3' },
        ];
        return (
          <div className="absolute flex flex-col" style={{ left: PL, right: 0, top: 0, bottom: 0, backgroundColor: '#f8f9fc', zIndex: 5, overflow: 'hidden' }}>
            <div className="bg-white border-b border-gray-200 shrink-0 flex items-center px-4 gap-4" style={{ minHeight: 56, height: 56 }}>
              <button onClick={() => setActivePage('techinfra')} className="flex items-center gap-2 h-[36px] pl-2.5 pr-3 rounded-lg text-white text-[12px] font-medium transition-colors hover:opacity-90" style={{ backgroundColor: '#005F02', boxShadow: '0 1px 2px rgba(0,0,0,0.06)' }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
                Detail Infrastruktur Teknologi
              </button>
              <span className="text-[15px] font-bold text-gray-800">Riwayat Perubahan Infrastruktur Teknologi</span>
            </div>
            <div className="p-4 flex-1 min-h-0 overflow-y-auto">
              <div className="bg-white rounded-[14px] shadow-md overflow-hidden max-w-4xl">
                <div className="px-5 py-4 border-b border-gray-100">
                  <p className="font-bold text-[15px] text-gray-800">Log perubahan data oleh PIC</p>
                  <p className="text-[12px] text-gray-500 mt-0.5">Siapa dan kapan terakhir mengubah data Infrastruktur Teknologi (CCTV, Drone).</p>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse" style={{ fontSize: 12 }}>
                    <thead><tr style={{ backgroundColor: '#005F02' }}>
                      <th className="text-left text-[11px] text-white font-semibold px-4 py-3">Waktu</th>
                      <th className="text-left text-[11px] text-white font-semibold px-4 py-3">User</th>
                      <th className="text-left text-[11px] text-white font-semibold px-4 py-3">Aksi</th>
                    </tr></thead>
                    <tbody>
                      {dummyTILogs.map((log, i) => (
                        <tr key={log.id} style={{ backgroundColor: i % 2 === 0 ? '#fff' : '#f9fafb', borderBottom: '1px solid #f3f4f6' }}>
                          <td className="px-4 py-3 text-[12px] text-gray-600">{log.waktu}</td>
                          <td className="px-4 py-3 text-[12px] font-medium text-gray-800">{log.user}</td>
                          <td className="px-4 py-3 text-[12px] text-gray-700">{log.aksi}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        );
      })()}

    </div>
  );
}