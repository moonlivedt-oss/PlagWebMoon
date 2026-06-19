const ANIMATION_PRESETS = {
    on:      { label: 'Включены', durationMs: 600, threshold: 0.12, reduce: false },
    slow:    { label: 'Плавные', durationMs: 1000, threshold: 0.18, reduce: false },
    subtle:  { label: 'Лёгкие', durationMs: 400, threshold: 0.08, reduce: false },
    off:     { label: 'Выключены', durationMs: 0, threshold: 0, reduce: true }
};

module.exports = ANIMATION_PRESETS;
