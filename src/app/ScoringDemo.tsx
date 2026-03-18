import { ScoringDashboard, MovingTimeDonutChart, AreaCoverageDonutChart, GPSBreakdownBarChart, UnitBreakdownProgressBar, DisiplinUploadGauge, ManagerCommentRadial, TheftReportSemiCircle, ProfilingBulletChart } from './components/ScoringCharts';

export default function ScoringDemo() {
  // Sample metrics - High Priority (Bad Performance)
  const highPriorityMetrics = {
    movingTimePercent: 42,
    kmActualVsBaseline: 72,
    gpsBreakdown: 20,
    unitBreakdown: 35,
    disiplinUpload: 68,
    managerCommentPercent: 52,
    theftReportPercent: 65,
    profilingPercent: 68,
    areaCoveragePercent: 78
  };

  // Sample metrics - Amber Priority (Medium Performance)
  const amberPriorityMetrics = {
    movingTimePercent: 65,
    kmActualVsBaseline: 88,
    gpsBreakdown: 11,
    unitBreakdown: 13,
    disiplinUpload: 87,
    managerCommentPercent: 87,
    theftReportPercent: 94,
    profilingPercent: 91,
    areaCoveragePercent: 93
  };

  // Sample metrics - Low Priority (Good Performance)
  const lowPriorityMetrics = {
    movingTimePercent: 92,
    kmActualVsBaseline: 96,
    gpsBreakdown: 5,
    unitBreakdown: 6,
    disiplinUpload: 100,
    managerCommentPercent: 96,
    theftReportPercent: 100,
    profilingPercent: 98,
    areaCoveragePercent: 100
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">KPI Scoring Dashboard - 8 Metrics</h1>
        
        {/* High Priority Section */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <h2 className="text-2xl font-semibold">High Priority Estate</h2>
            <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-semibold">Bad Performance</span>
          </div>
          <ScoringDashboard metrics={highPriorityMetrics} />
        </section>

        {/* Amber Priority Section */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <h2 className="text-2xl font-semibold">Amber Priority Estate</h2>
            <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm font-semibold">Medium Performance</span>
          </div>
          <ScoringDashboard metrics={amberPriorityMetrics} />
        </section>

        {/* Low Priority Section */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <h2 className="text-2xl font-semibold">Low Priority Estate</h2>
            <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold">Good Performance</span>
          </div>
          <ScoringDashboard metrics={lowPriorityMetrics} />
        </section>

        {/* Individual Charts Demo */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-4">Individual Chart Showcase</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <MovingTimeDonutChart metrics={amberPriorityMetrics} />
            <AreaCoverageDonutChart metrics={amberPriorityMetrics} />
            <GPSBreakdownBarChart metrics={amberPriorityMetrics} />
            <UnitBreakdownProgressBar metrics={amberPriorityMetrics} />
            <DisiplinUploadGauge metrics={amberPriorityMetrics} />
            <ManagerCommentRadial metrics={amberPriorityMetrics} />
            <TheftReportSemiCircle metrics={amberPriorityMetrics} />
            <ProfilingBulletChart metrics={amberPriorityMetrics} />
          </div>
        </section>

        {/* Legend */}
        <section className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold mb-4">Color Legend</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-green-500"></div>
              <span className="text-sm">Green: Target Achieved</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-yellow-500"></div>
              <span className="text-sm">Yellow: Warning (±5% from target)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-red-500"></div>
              <span className="text-sm">Red: Below Target</span>
            </div>
          </div>
          
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <h4 className="font-semibold mb-2">KPI Targets:</h4>
              <ul className="space-y-1 text-gray-600">
                <li>• Moving Time & Length: ≥90% (Bobot 15%)</li>
                <li>• GPS Breakdown: ≤10% (Bobot 20%)</li>
                <li>• Unit Breakdown: ≤10% (Bobot 20%)</li>
                <li>• Disiplin Upload: 100% (Bobot 10%)</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-2 opacity-0">Targets</h4>
              <ul className="space-y-1 text-gray-600">
                <li>• Komentar Manager: ≥90% (Bobot 5%)</li>
                <li>• Theft Report Approved: 100% (Bobot 10%)</li>
                <li>• Profiling: ≥95% (Bobot 10%)</li>
                <li>• Area Coverage: 100% (Bobot 10%)</li>
              </ul>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
