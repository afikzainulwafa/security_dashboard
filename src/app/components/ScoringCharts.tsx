interface Metrics {
  movingTimePercent: number;
  kmActualVsBaseline: number;
  gpsBreakdown: number;
  unitBreakdown: number;
  disiplinUpload: number;
  managerCommentPercent: number;
  theftReportPercent: number;
  profilingPercent: number;
  areaCoveragePercent: number;
}

// Helper function to get color based on value and target type
function getColor(value: number, target: number, isReverse: boolean = false): string {
  if (isReverse) {
    // For metrics where lower is better (GPS Breakdown, Unit Breakdown)
    if (value <= target) return '#4CAF50'; // Green
    if (value <= target + 5) return '#FFC107'; // Yellow
    return '#F44336'; // Red
  } else {
    // For metrics where higher is better
    if (value >= target) return '#4CAF50'; // Green
    if (value >= target - 5) return '#FFC107'; // Yellow
    return '#F44336'; // Red
  }
}

// Helper function for score-based color (for donut charts)
function getScoreColor(score: number): string {
  if (score >= 100) return '#4CAF50'; // Green
  if (score >= 95) return '#8BC34A'; // Light Green
  if (score >= 85) return '#FFC107'; // Yellow
  return '#F44336'; // Red
}

// Helper function for Area Coverage color
function getCoverageColor(score: number): string {
  if (score === 100) return '#4CAF50'; // Green
  if (score >= 95) return '#FFC107'; // Yellow
  return '#F44336'; // Red
}

// 1. Moving Time & Length - Block Chart with SCORE (Target ≥90%)
export function MovingTimeDonutChart({ metrics }: { metrics: Metrics }) {
  // Calculate scores based on Excel formula
  const scoreMovingTime = Math.min(metrics.movingTimePercent / 90, 1.0);
  const scoreKM = Math.min(metrics.kmActualVsBaseline / 90, 1.0);
  const finalScore = ((scoreMovingTime * 50) + (scoreKM * 50)) * 100;
  
  const color = getScoreColor(finalScore);
  
  // Individual component colors
  const colorMovingTime = getColor(metrics.movingTimePercent, 90);
  const colorKM = getColor(metrics.kmActualVsBaseline, 90);

  return (
    <div className="bg-white rounded-lg shadow p-4 relative">
      {/* Badge Bobot */}
      <div className="absolute top-3 right-3 bg-blue-100 text-blue-700 text-xs font-bold px-2 py-1 rounded">
        Bobot 15%
      </div>
      
      <h3 className="text-sm font-semibold mb-4">Moving Time & Length</h3>
      <p className="text-[10px] text-gray-500 mb-2">Target: ≥90% | Values: MT={metrics.movingTimePercent}%, KM={metrics.kmActualVsBaseline}%</p>
      
      <div className="flex flex-col">
        {/* Overall Score Block */}
        <div className="mb-4 bg-gray-100 rounded-lg p-3">
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs font-semibold text-gray-700">Overall Score</span>
            <span className="text-2xl font-bold" style={{color}}>{finalScore.toFixed(1)}%</span>
          </div>
          <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
            <div 
              className="h-full rounded-full transition-all duration-500"
              style={{width: `${finalScore}%`, backgroundColor: color}}
            ></div>
          </div>
          <div className="flex justify-between mt-1">
            <span className="text-[10px] text-gray-500">0%</span>
            <span className="text-[10px] font-semibold text-green-600">Target 90%</span>
            <span className="text-[10px] text-gray-500">100%</span>
          </div>
        </div>
        
        {/* Component Breakdown */}
        <div className="space-y-3">
          {/* Moving Time Component */}
          <div>
            <div className="flex justify-between items-center mb-1">
              <span className="text-xs text-gray-600">Moving Time vs Move+Stop</span>
              <span className="text-sm font-bold" style={{color: colorMovingTime}}>{metrics.movingTimePercent}%</span>
            </div>
            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
              <div 
                className="h-full rounded-full transition-all duration-500"
                style={{width: `${metrics.movingTimePercent}%`, backgroundColor: colorMovingTime}}
              ></div>
            </div>
          </div>
          
          {/* KM Baseline Component */}
          <div>
            <div className="flex justify-between items-center mb-1">
              <span className="text-xs text-gray-600">KM Actual vs KM Baseline</span>
              <span className="text-sm font-bold" style={{color: colorKM}}>{metrics.kmActualVsBaseline}%</span>
            </div>
            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
              <div 
                className="h-full rounded-full transition-all duration-500"
                style={{width: `${metrics.kmActualVsBaseline}%`, backgroundColor: colorKM}}
              ></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// 2. GPS Breakdown - Vertical Bar Chart (Target ≤10%)
export function GPSBreakdownBarChart({ metrics }: { metrics: Metrics }) {
  const value = metrics.gpsBreakdown;
  const color = getColor(value, 10, true);

  return (
    <div className="bg-white rounded-lg shadow p-4">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-sm font-semibold">GPS Breakdown (20%)</h3>
        <span className={`text-xs px-2 py-1 rounded`} style={{backgroundColor: color + '20', color}}>
          Target: ≤10%
        </span>
      </div>
      <div className="flex items-center gap-4">
        <div className="flex-1">
          <div className="flex justify-between mb-1">
            <span className="text-xs text-gray-600">Breakdown Rate</span>
            <span className="text-sm font-bold" style={{color}}>{value}%</span>
          </div>
          <div className="h-6 bg-gray-200 rounded-full overflow-hidden relative">
            <div 
              className="h-full transition-all duration-500 rounded-full"
              style={{width: `${value}%`, backgroundColor: color}}
            ></div>
            {/* Target marker */}
            <div className="absolute top-0 left-[10%] w-0.5 h-full bg-green-700 opacity-50"></div>
          </div>
          <div className="flex justify-between mt-1">
            <span className="text-xs text-gray-500">0%</span>
            <span className="text-xs text-green-700">Target: 10%</span>
            <span className="text-xs text-gray-500">100%</span>
          </div>
        </div>
        <div className="min-w-[60px] text-right">
          <div className="text-2xl font-bold" style={{color}}>{value}%</div>
          <div className="text-xs text-gray-600">GPS</div>
        </div>
      </div>
    </div>
  );
}

// 3. Unit Breakdown - Horizontal Progress Bar (Target ≤10%)
export function UnitBreakdownProgressBar({ metrics }: { metrics: Metrics }) {
  const value = metrics.unitBreakdown;
  const color = getColor(value, 10, true);

  return (
    <div className="bg-white rounded-lg shadow p-4">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-sm font-semibold">Unit Breakdown (20%)</h3>
        <span className={`text-xs px-2 py-1 rounded`} style={{backgroundColor: color + '20', color}}>
          Target: ≤10%
        </span>
      </div>
      <div className="flex items-center gap-4">
        <div className="flex-1">
          <div className="flex justify-between mb-1">
            <span className="text-xs text-gray-600">Breakdown Rate</span>
            <span className="text-xs font-semibold" style={{color}}>{value}%</span>
          </div>
          <div className="h-6 bg-gray-200 rounded-full overflow-hidden relative">
            <div 
              className="h-full transition-all duration-500 rounded-full flex items-center justify-end pr-2"
              style={{width: `${value}%`, backgroundColor: color}}
            >
              {value > 15 && <span className="text-white text-xs font-bold">{value}%</span>}
            </div>
            {/* Target marker */}
            <div className="absolute top-0 left-[10%] w-0.5 h-full bg-green-700 opacity-50"></div>
          </div>
          <div className="flex justify-between mt-1">
            <span className="text-xs text-gray-500">0%</span>
            <span className="text-xs text-green-700">Target: 10%</span>
            <span className="text-xs text-gray-500">100%</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// 4. Disiplin Upload - Gauge/Speedometer (Target =100%)
export function DisiplinUploadGauge({ metrics }: { metrics: Metrics }) {
  const value = metrics.disiplinUpload;
  const color = getColor(value, 100);
  const rotation = (value / 100) * 180 - 90;

  return (
    <div className="bg-white rounded-lg shadow p-4">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-sm font-semibold">Disiplin Upload (10%)</h3>
        <span className={`text-xs px-2 py-1 rounded`} style={{backgroundColor: color + '20', color}}>
          Target: 100%
        </span>
      </div>
      <div className="relative flex flex-col items-center">
        <div className="relative w-32 h-16 overflow-hidden">
          {/* Background arc */}
          <svg className="absolute inset-0" viewBox="0 0 128 64">
            <path
              d="M 8 60 A 56 56 0 0 1 120 60"
              fill="none"
              stroke="#E0E0E0"
              strokeWidth="12"
              strokeLinecap="round"
            />
            {/* Colored arc */}
            <path
              d="M 8 60 A 56 56 0 0 1 120 60"
              fill="none"
              stroke={color}
              strokeWidth="12"
              strokeLinecap="round"
              strokeDasharray={`${(value / 100) * 176} 176`}
            />
          </svg>
          {/* Needle */}
          <div 
            className="absolute left-1/2 bottom-0 w-1 h-14 origin-bottom"
            style={{
              backgroundColor: color,
              transform: `translateX(-50%) rotate(${rotation}deg)`,
              transition: 'transform 0.5s ease-out'
            }}
          >
            <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full" style={{backgroundColor: color}}></div>
          </div>
          {/* Center dot */}
          <div className="absolute left-1/2 bottom-0 w-3 h-3 rounded-full bg-gray-800 -translate-x-1/2"></div>
        </div>
        <div className="text-2xl font-bold mt-2" style={{color}}>{value}%</div>
        <div className="text-xs text-gray-600">Upload Rate</div>
      </div>
    </div>
  );
}

// 5. Komentar Manager - Radial Progress (Target ≥90%)
export function ManagerCommentRadial({ metrics }: { metrics: Metrics }) {
  const value = metrics.managerCommentPercent;
  const color = getColor(value, 90);
  const radius = 45;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (value / 100) * circumference;

  return (
    <div className="bg-white rounded-lg shadow p-4">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-sm font-semibold">Komentar Manager (5%)</h3>
        <span className={`text-xs px-2 py-1 rounded`} style={{backgroundColor: color + '20', color}}>
          Target: ≥90%
        </span>
      </div>
      <div className="flex flex-col items-center">
        <div className="relative w-28 h-28">
          <svg className="transform -rotate-90 w-full h-full">
            {/* Background circle */}
            <circle
              cx="56"
              cy="56"
              r={radius}
              fill="none"
              stroke="#E0E0E0"
              strokeWidth="10"
            />
            {/* Progress circle */}
            <circle
              cx="56"
              cy="56"
              r={radius}
              fill="none"
              stroke={color}
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              style={{transition: 'stroke-dashoffset 0.5s ease-out'}}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <div className="text-2xl font-bold" style={{color}}>{value}%</div>
            <div className="text-xs text-gray-600">Comment</div>
          </div>
        </div>
      </div>
    </div>
  );
}

// 6. Theft Report - Semi Circle Chart (Target =100%)
export function TheftReportSemiCircle({ metrics }: { metrics: Metrics }) {
  const value = metrics.theftReportPercent;
  const color = getColor(value, 100);
  const rotation = (value / 100) * 180;

  return (
    <div className="bg-white rounded-lg shadow p-4">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-sm font-semibold">Theft Report Approved (10%)</h3>
        <span className={`text-xs px-2 py-1 rounded`} style={{backgroundColor: color + '20', color}}>
          Target: 100%
        </span>
      </div>
      <div className="flex flex-col items-center">
        <div className="relative w-32 h-16 overflow-hidden">
          <svg className="absolute inset-0" viewBox="0 0 128 64">
            {/* Background semi-circle */}
            <path
              d="M 8 60 A 56 56 0 0 1 120 60"
              fill="none"
              stroke="#E0E0E0"
              strokeWidth="16"
            />
            {/* Colored semi-circle */}
            <path
              d="M 8 60 A 56 56 0 0 1 120 60"
              fill="none"
              stroke={color}
              strokeWidth="16"
              strokeDasharray={`${(value / 100) * 176} 176`}
            />
          </svg>
        </div>
        <div className="text-2xl font-bold mt-2" style={{color}}>{value}%</div>
        <div className="text-xs text-gray-600">Approved</div>
      </div>
    </div>
  );
}

// 7. Profiling - Bullet Chart (Target ≥95%)
export function ProfilingBulletChart({ metrics }: { metrics: Metrics }) {
  const value = metrics.profilingPercent;
  const color = getColor(value, 95);

  return (
    <div className="bg-white rounded-lg shadow p-4">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-sm font-semibold">Profiling (10%)</h3>
        <span className={`text-xs px-2 py-1 rounded`} style={{backgroundColor: color + '20', color}}>
          Target: ≥95%
        </span>
      </div>
      <div className="flex items-center gap-4">
        <div className="flex-1">
          {/* Bullet chart background bands */}
          <div className="relative h-8 bg-gray-100 rounded">
            {/* Poor band (0-85) */}
            <div className="absolute left-0 top-0 h-full bg-red-100 rounded-l" style={{width: '85%'}}></div>
            {/* Warning band (85-95) */}
            <div className="absolute left-[85%] top-0 h-full bg-yellow-100" style={{width: '10%'}}></div>
            {/* Good band (95-100) */}
            <div className="absolute left-[95%] top-0 h-full bg-green-100 rounded-r" style={{width: '5%'}}></div>
            
            {/* Actual value bar */}
            <div 
              className="absolute top-1 left-1 h-6 rounded transition-all duration-500"
              style={{width: `calc(${value}% - 8px)`, backgroundColor: color}}
            ></div>
            
            {/* Target marker at 95% */}
            <div className="absolute top-0 h-full w-1 bg-green-700" style={{left: '95%'}}></div>
          </div>
          
          <div className="flex justify-between mt-1 text-xs">
            <span className="text-gray-500">0%</span>
            <span className="text-red-600">85%</span>
            <span className="text-green-700">95%</span>
            <span className="text-gray-500">100%</span>
          </div>
        </div>
        <div className="min-w-[60px] text-right">
          <div className="text-2xl font-bold" style={{color}}>{value}%</div>
          <div className="text-xs text-gray-600">Profile</div>
        </div>
      </div>
    </div>
  );
}

// 8. Area Coverage - Block Chart with SCORE (Target =100%)
export function AreaCoverageDonutChart({ metrics }: { metrics: Metrics }) {
  // Calculate score based on Excel formula
  const coverageScore = Math.min(metrics.areaCoveragePercent / 100, 1.0) * 100;
  const color = getCoverageColor(coverageScore);

  return (
    <div className="bg-white rounded-lg shadow p-4 relative">
      {/* Badge Bobot */}
      <div className="absolute top-3 right-3 bg-blue-100 text-blue-700 text-xs font-bold px-2 py-1 rounded">
        Bobot 10%
      </div>
      
      <h3 className="text-sm font-semibold mb-4">Area Coverage - Rawan</h3>
      
      <div className="flex flex-col">
        {/* Overall Score Block */}
        <div className="mb-4 bg-gray-100 rounded-lg p-3">
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs font-semibold text-gray-700">Coverage Score</span>
            <span className="text-2xl font-bold" style={{color}}>{coverageScore.toFixed(1)}%</span>
          </div>
          <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
            <div 
              className="h-full rounded-full transition-all duration-500"
              style={{width: `${coverageScore}%`, backgroundColor: color}}
            ></div>
          </div>
          <div className="flex justify-between mt-1">
            <span className="text-[10px] text-gray-500">0%</span>
            <span className="text-[10px] font-semibold text-green-600">Target 100%</span>
          </div>
        </div>
        
        {/* Status indicator with visual blocks */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
              <div 
                className="h-full rounded-full transition-all duration-500"
                style={{
                  width: `${coverageScore}%`, 
                  backgroundColor: color
                }}
              ></div>
            </div>
          </div>
          
          <div className="text-center">
            <div 
              className="inline-block px-3 py-1.5 rounded-full text-xs font-semibold"
              style={{backgroundColor: color + '20', color}}
            >
              {coverageScore === 100 ? '✓ Excellent Coverage' : coverageScore >= 95 ? '⚠ Good Coverage' : '✗ Need Improvement'}
            </div>
          </div>
          
          {/* Visual block representation */}
          <div className="grid grid-cols-10 gap-1 mt-3">
            {Array.from({ length: 10 }).map((_, i) => {
              const blockThreshold = (i + 1) * 10;
              const isFilled = coverageScore >= blockThreshold;
              return (
                <div
                  key={i}
                  className="h-6 rounded transition-all duration-300"
                  style={{
                    backgroundColor: isFilled ? color : '#E0E0E0',
                    opacity: isFilled ? 1 : 0.3
                  }}
                />
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

// Main Scoring Dashboard Grid
export function ScoringDashboard({ metrics }: { metrics: Metrics }) {
  // Calculate overall score
  const overallScore = (
    (Math.min(metrics.movingTimePercent / 90 + metrics.kmActualVsBaseline / 90, 2) / 2 * 15) +
    (metrics.gpsBreakdown <= 10 ? 20 : metrics.gpsBreakdown <= 15 ? 15 : 10) +
    (metrics.unitBreakdown <= 10 ? 20 : metrics.unitBreakdown <= 15 ? 15 : 10) +
    (metrics.disiplinUpload === 100 ? 10 : metrics.disiplinUpload >= 95 ? 8 : 5) +
    (metrics.managerCommentPercent >= 90 ? 5 : metrics.managerCommentPercent >= 85 ? 4 : 3) +
    (metrics.theftReportPercent === 100 ? 10 : metrics.theftReportPercent >= 95 ? 8 : 5) +
    (metrics.profilingPercent >= 95 ? 10 : metrics.profilingPercent >= 90 ? 8 : 5) +
    (metrics.areaCoveragePercent === 100 ? 10 : metrics.areaCoveragePercent >= 95 ? 8 : 5)
  );
  
  const scoreColor = overallScore >= 90 ? '#4CAF50' : overallScore >= 75 ? '#FFC107' : '#F44336';
  
  return (
    <div>
      {/* Overall Score Indicator */}
      <div className="mb-4 p-3 rounded-lg" style={{backgroundColor: scoreColor + '15', borderLeft: `4px solid ${scoreColor}`}}>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-600 mb-1">Overall Performance Score</p>
            <p className="text-2xl font-bold" style={{color: scoreColor}}>{overallScore.toFixed(1)}/100</p>
          </div>
          <div className="text-right">
            <p className="text-[10px] text-gray-500">Live Data from Filter</p>
            <p className="text-[10px] font-mono text-gray-600">
              MT:{metrics.movingTimePercent} | KM:{metrics.kmActualVsBaseline} | GPS:{metrics.gpsBreakdown}
            </p>
          </div>
        </div>
      </div>
      
      {/* Charts Grid */}
      <div className="grid grid-cols-2 gap-4 p-4">
        <MovingTimeDonutChart metrics={metrics} />
        <GPSBreakdownBarChart metrics={metrics} />
        <UnitBreakdownProgressBar metrics={metrics} />
        <DisiplinUploadGauge metrics={metrics} />
        <ManagerCommentRadial metrics={metrics} />
        <TheftReportSemiCircle metrics={metrics} />
        <ProfilingBulletChart metrics={metrics} />
        <AreaCoverageDonutChart metrics={metrics} />
      </div>
    </div>
  );
}