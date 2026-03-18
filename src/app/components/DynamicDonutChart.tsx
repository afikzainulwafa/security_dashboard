interface DonutChartProps {
  percentage: number;
  size?: number;
  strokeWidth?: number;
  targetPercentage?: number;
  isReverse?: boolean; // For metrics where lower is better
  colors?: {
    good: string;
    warning: string;
    bad: string;
    background: string;
  };
}

export function DynamicDonutChart({ 
  percentage, 
  size = 133, 
  strokeWidth = 20,
  targetPercentage = 90,
  isReverse = false,
  colors = {
    good: '#00C230',
    warning: '#FFC000',
    bad: '#F90C0A',
    background: '#D9D9D9'
  }
}: DonutChartProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;

  // Determine color based on percentage and target
  const getColor = () => {
    if (isReverse) {
      // For metrics where lower is better
      if (percentage <= targetPercentage) return colors.good;
      if (percentage <= targetPercentage + 5) return colors.warning;
      return colors.bad;
    } else {
      // For metrics where higher is better
      if (percentage >= targetPercentage) return colors.good;
      if (percentage >= targetPercentage - 5) return colors.warning;
      return colors.bad;
    }
  };

  const fillColor = getColor();

  return (
    <svg 
      width={size} 
      height={size} 
      viewBox={`0 0 ${size} ${size}`}
      className="transform -rotate-90"
    >
      {/* Background circle */}
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke={colors.background}
        strokeWidth={strokeWidth}
      />
      {/* Foreground circle (animated) */}
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke={fillColor}
        strokeWidth={strokeWidth}
        strokeDasharray={circumference}
        strokeDashoffset={offset}
        strokeLinecap="round"
        style={{
          transition: 'stroke-dashoffset 0.6s ease-in-out, stroke 0.3s ease-in-out'
        }}
      />
    </svg>
  );
}

interface MovingTimeDonutProps {
  movingTimePercent: number;
  stopPercent: number;
  size?: number;
  strokeWidth?: number;
}

export function MovingTimeDonut({ 
  movingTimePercent, 
  stopPercent,
  size = 139,
  strokeWidth = 25
}: MovingTimeDonutProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  
  // Calculate score with proper weighting
  // Moving Time = 15% weight, Stop = 85% weight
  const movingTimeScore = movingTimePercent * 0.15;
  const stopScore = (100 - stopPercent) * 0.85; // Inverted because lower stop is better
  const totalScore = movingTimeScore + stopScore;
  
  // Determine color based on total score
  const getColor = () => {
    if (totalScore >= 90) return '#00C230'; // Green
    if (totalScore >= 70) return '#FFC000'; // Yellow
    return '#F90C0A'; // Red
  };

  const scoreColor = getColor();

  // For full circle (100%), we use movingTimePercent and fill the rest with stop
  // Calculate what percentage moving takes in the full circle
  const movingPercentOfCircle = movingTimePercent;
  const stopPercentOfCircle = 100 - movingTimePercent; // Fill the rest to make 100%

  // Calculate offsets for two segments (full circle = 100%)
  const movingArcLength = (movingPercentOfCircle / 100) * circumference;
  const stopArcLength = (stopPercentOfCircle / 100) * circumference;

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg 
        width={size} 
        height={size} 
        viewBox={`0 0 ${size} ${size}`}
        className="transform -rotate-90"
      >
        {/* Stop segment (red) - drawn first as background */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#F90C0A"
          strokeWidth={strokeWidth}
          strokeDasharray={`${stopArcLength} ${circumference}`}
          strokeDashoffset={-movingArcLength}
          strokeLinecap="butt"
          style={{
            transition: 'stroke-dashoffset 0.6s ease-in-out'
          }}
        />
        {/* Moving segment (yellow-green) - drawn on top */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#CFF25A"
          strokeWidth={strokeWidth}
          strokeDasharray={`${movingArcLength} ${circumference}`}
          strokeDashoffset={0}
          strokeLinecap="butt"
          style={{
            transition: 'stroke-dashoffset 0.6s ease-in-out'
          }}
        />
      </svg>
      {/* Score and breakdown display in center */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <div className="text-center">
          <div className="text-[9px] font-semibold space-y-0.5">
            <div className="flex items-center justify-center gap-1">
              <div className="w-2 h-2 rounded-sm" style={{ backgroundColor: '#CFF25A' }}></div>
              <span className="text-gray-700">Moving: {movingTimePercent}%</span>
            </div>
            <div className="flex items-center justify-center gap-1">
              <div className="w-2 h-2 rounded-sm" style={{ backgroundColor: '#F90C0A' }}></div>
              <span className="text-gray-700">Stop: {stopPercent}%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}