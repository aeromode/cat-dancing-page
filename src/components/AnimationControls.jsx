import '../styles/animations.css'

const SPEED_OPTIONS = [
  { label: '느리게', value: 0.5 },
  { label: '보통', value: 1 },
  { label: '빠르게', value: 2 },
  { label: '매우 빠르게', value: 3 },
]

export default function AnimationControls({ isPlaying, speed, onToggle, onSpeedChange }) {
  return (
    <div className="controls" role="group" aria-label="애니메이션 제어">
      <button
        className={`btn-toggle ${isPlaying ? 'playing' : 'paused'}`}
        onClick={onToggle}
        aria-label={isPlaying ? '애니메이션 정지' : '애니메이션 시작'}
      >
        {isPlaying ? '⏸ 정지' : '▶ 시작'}
      </button>

      <div className="speed-controls" role="group" aria-label="속도 조절">
        <span className="speed-label">속도</span>
        {SPEED_OPTIONS.map(option => (
          <button
            key={option.value}
            className={`btn-speed ${speed === option.value ? 'active' : ''}`}
            onClick={() => onSpeedChange(option.value)}
            aria-pressed={speed === option.value}
            aria-label={`속도 ${option.label}`}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  )
}
