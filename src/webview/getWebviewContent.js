const { getNonce } = require('../utils/escape');
const THEMES = require('../data/themes');
const FONT_PRESETS = require('../data/fontPresets');
const STYLE_PRESETS = require('../data/stylePresets');
const INDUSTRY_TEMPLATES = require('../data/industryTemplates');
const FOOTER_LAYOUTS = require('../data/footerLayouts');
const ANIMATION_PRESETS = require('../data/animationPresets');
const FORM_PRESETS = require('../data/formPresets');
const CURSOR_PRESETS = require('../data/cursorPresets');
const SCROLL_ANIMATIONS = require('../data/scrollAnimations');
const HOVER_EFFECTS = require('../data/hoverEffects');
const CARD_EFFECTS = require('../data/cardEffects');
const BACKGROUND_PRESETS = require('../data/backgroundPresets');
const COOKIE_BANNER_STYLES = require('../data/cookieBannerStyles');
const CONTENT_BLOCKS = require('../data/contentBlocks');
const COMPLEXITY_LEVELS = require('../data/complexityLevels');

function getWebviewContent() {
    const nonce = getNonce();
    const themesJson = JSON.stringify(THEMES);
    const fontsJson = JSON.stringify(FONT_PRESETS);
    const stylesJson = JSON.stringify(STYLE_PRESETS);
    const industryJson = JSON.stringify(INDUSTRY_TEMPLATES);
    const complexityLevelsJson = JSON.stringify(COMPLEXITY_LEVELS);
    const footerLayoutsJson = JSON.stringify(FOOTER_LAYOUTS);
    const animPresetsJson = JSON.stringify(ANIMATION_PRESETS);
    const formPresetsJson = JSON.stringify(FORM_PRESETS);
    const cursorPresetsJson = JSON.stringify(CURSOR_PRESETS);
    const scrollAnimsJson = JSON.stringify(SCROLL_ANIMATIONS);
    const hoverEffectsJson = JSON.stringify(HOVER_EFFECTS);
    const cardEffectsJson = JSON.stringify(CARD_EFFECTS);
    const bgPresetsJson = JSON.stringify(BACKGROUND_PRESETS);
    const cookieStylesJson = JSON.stringify(COOKIE_BANNER_STYLES);
    const contentBlocksJson = JSON.stringify(CONTENT_BLOCKS);

    return `<!DOCTYPE html>
<html lang="ru">
<head>
    <meta charset="UTF-8">
    <meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline' https://fonts.googleapis.com; script-src 'nonce-${nonce}'; font-src https://fonts.gstatic.com;">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Создать сайт</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            padding: 24px;
            background: var(--vscode-editor-background);
            color: var(--vscode-editor-foreground);
            line-height: 1.5;
        }
        .wizard { max-width: 880px; margin: 0 auto; }

        .step { display: none; animation: fadeIn 0.3s; }
        .step.active { display: block; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }

        h1 { margin-bottom: 6px; color: var(--vscode-foreground); font-size: 1.6rem; }
        .subtitle { color: var(--vscode-descriptionForeground); margin-bottom: 28px; font-size: 0.95rem; }

        .form-group { margin-bottom: 22px; }
        label { display: block; margin-bottom: 8px; font-weight: 500; font-size: 0.9rem; }

        input[type="text"], input[type="color"], input[type="number"], input[type="url"], input[type="email"], textarea, select {
            width: 100%; padding: 10px 12px;
            background: var(--vscode-input-background); color: var(--vscode-input-foreground);
            border: 1px solid var(--vscode-input-border, transparent);
            border-radius: 4px; font-size: 14px; font-family: inherit;
        }
        input:focus, textarea:focus, select:focus { outline: 0; border-color: var(--vscode-focusBorder); }

        .color-picker-group { display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: 14px; margin-top: 10px; }
        .color-item { display: flex; flex-direction: column; gap: 6px; }
        .color-item label { font-size: 12px; }
        input[type="color"] { height: 44px; cursor: pointer; padding: 3px; }

        .btn {
            padding: 9px 18px; border: 0; border-radius: 4px; cursor: pointer;
            font-size: 14px; font-family: inherit; font-weight: 500;
            transition: opacity 0.2s, transform 0.1s;
        }
        .btn:hover { opacity: 0.88; }
        .btn:active { transform: translateY(1px); }
        .btn:disabled { opacity: 0.4; cursor: not-allowed; }
        .btn-primary { background: var(--vscode-button-background); color: var(--vscode-button-foreground); }
        .btn-secondary { background: var(--vscode-button-secondaryBackground); color: var(--vscode-button-secondaryForeground); }
        .btn-danger { background: #c53030; color: #fff; }
        .btn-small { padding: 5px 10px; font-size: 12px; }
        .button-group { display: flex; gap: 10px; margin-top: 30px; flex-wrap: wrap; }

        .progress { display: flex; gap: 8px; margin-bottom: 28px; }
        .progress-step { flex: 1; height: 5px; background: var(--vscode-panel-border); border-radius: 3px; transition: background 0.3s; }
        .progress-step.completed { background: var(--vscode-button-background); }

        /* Cards grids */
        .style-grid, .themes-grid, .fonts-grid {
            display: grid; gap: 14px; margin-top: 12px;
        }
        .style-grid { grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); }
        .themes-grid { grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); }
        .fonts-grid { grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); }

        .choice-card {
            border: 2px solid var(--vscode-panel-border);
            border-radius: 8px; padding: 14px; cursor: pointer;
            transition: all 0.2s;
            background: transparent; color: inherit; font-family: inherit;
            text-align: left; display: flex; flex-direction: column; gap: 8px;
        }
        .choice-card:hover { border-color: var(--vscode-button-background); transform: translateY(-2px); }
        .choice-card.selected { border-color: var(--vscode-button-background); background: color-mix(in srgb, var(--vscode-button-background) 12%, transparent); }

        .choice-title { font-weight: 600; font-size: 0.95rem; }
        .choice-desc { color: var(--vscode-descriptionForeground); font-size: 0.8rem; }

        /* Theme preview */
        .theme-preview { display: flex; gap: 4px; height: 50px; border-radius: 4px; overflow: hidden; }
        .theme-color { flex: 1; }

        /* Font preview */
        .font-preview { font-size: 1.4rem; font-weight: 600; line-height: 1.2; }
        .font-preview-sample { color: var(--vscode-descriptionForeground); font-size: 0.85rem; line-height: 1.4; }

        /* Style preset preview */
        .style-preset-preview {
            display: flex; gap: 4px; align-items: center; height: 40px;
        }
        .style-preset-preview .shape {
            background: var(--vscode-button-background); height: 28px;
        }

        /* Sections list */
        .section-builder {
            border: 1px solid var(--vscode-panel-border);
            border-radius: 6px; margin-bottom: 8px;
            background: var(--vscode-editor-background);
            overflow: hidden;
        }
        .section-header {
            display: flex; justify-content: space-between; align-items: center;
            padding: 12px 14px; gap: 10px; cursor: pointer;
            background: color-mix(in srgb, var(--vscode-editor-background) 50%, var(--vscode-panel-border));
        }
        .section-header:hover { background: color-mix(in srgb, var(--vscode-editor-background) 30%, var(--vscode-panel-border)); }
        .section-title-wrap { display: flex; align-items: center; gap: 10px; flex: 1; min-width: 0; }
        .section-icon { font-size: 1.2rem; flex-shrink: 0; }
        .section-title-text { font-weight: 600; font-size: 0.95rem; }
        .section-controls { display: flex; gap: 4px; align-items: center; flex-shrink: 0; }
        .section-edit-body { padding: 14px; border-top: 1px solid var(--vscode-panel-border); display: none; }
        .section-builder.expanded .section-edit-body { display: block; }
        .section-builder.expanded .expand-icon { transform: rotate(90deg); }
        .expand-icon { transition: transform 0.2s; display: inline-block; }

        /* Editor for section content fields */
        .field-row { display: flex; gap: 8px; margin-bottom: 8px; align-items: flex-end; }
        .field-row > div { flex: 1; }
        .field-row .btn { align-self: flex-end; }
        .repeater { border: 1px dashed var(--vscode-panel-border); border-radius: 4px; padding: 10px; margin-bottom: 10px; }
        .repeater + .repeater { margin-top: -2px; }
        .repeater-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; font-size: 0.85rem; font-weight: 600; color: var(--vscode-descriptionForeground); }
        .add-item-btn { margin-top: 6px; }
        .small-input { padding: 6px 8px; font-size: 13px; }

        .add-section-row { display: flex; gap: 8px; align-items: end; }
        .add-section-row select { flex: 1; }

        .empty-state {
            text-align: center; padding: 30px;
            color: var(--vscode-descriptionForeground);
            border: 1px dashed var(--vscode-panel-border);
            border-radius: 4px;
        }

        .error-msg { color: #e57373; font-size: 13px; margin-top: 5px; min-height: 18px; }

        .checkbox-row { display: flex; align-items: center; gap: 8px; }
        .checkbox-row input[type="checkbox"] { width: auto; }
        .checkbox-row label { margin: 0; cursor: pointer; }

        .info-box {
            background: color-mix(in srgb, var(--vscode-button-background) 10%, transparent);
            border-left: 3px solid var(--vscode-button-background);
            padding: 12px 14px; border-radius: 4px; font-size: 0.85rem;
            margin-bottom: 18px;
        }

        /* Layout chips */
        .layout-selector {
            background: color-mix(in srgb, var(--vscode-button-background) 6%, transparent);
            border-radius: 6px; padding: 12px 14px;
            border: 1px solid color-mix(in srgb, var(--vscode-button-background) 20%, var(--vscode-panel-border));
        }
        .layout-choices {
            display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px;
        }
        .layout-chip {
            padding: 6px 12px; font-size: 12px;
            background: var(--vscode-editor-background);
            color: var(--vscode-foreground);
            border: 1px solid var(--vscode-panel-border);
            border-radius: 999px; cursor: pointer;
            transition: all 0.15s;
            font-family: inherit;
        }
        .layout-chip:hover { border-color: var(--vscode-button-background); }
        .layout-chip.selected {
            background: var(--vscode-button-background);
            color: var(--vscode-button-foreground);
            border-color: var(--vscode-button-background);
            font-weight: 600;
        }

        /* Industry templates */
        .industry-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 12px;
            margin-top: 18px;
        }
        .industry-card {
            display: flex; flex-direction: column; gap: 6px;
            padding: 18px 16px; text-align: left;
            background: var(--vscode-editor-background);
            border: 2px solid var(--vscode-panel-border);
            border-radius: 8px; cursor: pointer;
            transition: all 0.2s;
            font-family: inherit; color: inherit;
        }
        .industry-card:hover { border-color: var(--vscode-button-background); transform: translateY(-2px); }
        .industry-card.selected {
            border-color: var(--vscode-button-background);
            background: color-mix(in srgb, var(--vscode-button-background) 12%, transparent);
        }
        .industry-icon { font-size: 2rem; line-height: 1; }
        .industry-label { font-size: 0.95rem; font-weight: 600; }
        .industry-desc { font-size: 0.8rem; color: var(--vscode-descriptionForeground); line-height: 1.4; }
        .industry-sections-count {
            font-size: 0.75rem; color: var(--vscode-descriptionForeground);
            margin-top: 4px;
        }

        .industry-templates-block {
            border: 1px solid var(--vscode-panel-border);
            border-radius: 8px;
            padding: 12px 16px;
            background: color-mix(in srgb, var(--vscode-button-background) 5%, transparent);
        }
        .industry-templates-summary {
            cursor: pointer;
            font-weight: 600;
            font-size: 0.95rem;
            user-select: none;
            list-style: none;
            padding: 4px 0;
        }
        .industry-templates-summary::-webkit-details-marker { display: none; }
        .industry-templates-summary::before {
            content: '▶'; display: inline-block;
            margin-right: 8px; transition: transform 0.2s;
            font-size: 0.8rem;
        }
        .industry-templates-block[open] .industry-templates-summary::before {
            transform: rotate(90deg);
        }

        /* Step 7: Footer & Animations */
        .footer-layout-grid, .anim-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
            gap: 10px;
            margin-bottom: 14px;
        }
        .effect-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
            gap: 8px;
            margin-top: 8px;
        }
        .bg-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
            gap: 8px;
            margin-top: 8px;
        }
        .choice-card-title {
            font-size: 0.95rem;
            font-weight: 600;
            margin-bottom: 4px;
        }
        .choice-card-desc {
            font-size: 0.8rem;
            color: var(--vscode-descriptionForeground);
            line-height: 1.4;
        }
        .footer-detail {
            margin-bottom: 14px;
            padding: 10px 12px;
            border: 1px solid var(--vscode-panel-border);
            border-radius: 6px;
            background: var(--vscode-editor-background);
        }
        .footer-detail summary {
            cursor: pointer;
            font-weight: 600;
            font-size: 0.9rem;
            user-select: none;
            list-style: none;
            padding: 4px 0;
        }
        .footer-detail summary::-webkit-details-marker { display: none; }
        .footer-detail summary::before {
            content: '▶';
            display: inline-block;
            margin-right: 6px;
            font-size: 0.7rem;
            transition: transform 0.2s;
        }
        .footer-detail[open] summary::before {
            transform: rotate(90deg);
        }
        .footer-column-block {
            padding: 10px;
            margin-bottom: 10px;
            border: 1px dashed var(--vscode-panel-border);
            border-radius: 6px;
        }
        .footer-column-title-row {
            display: flex;
            gap: 8px;
            margin-bottom: 8px;
            align-items: center;
        }
        .footer-column-title-row input {
            flex: 1;
            font-weight: 600;
        }
        .footer-link-row, .footer-social-row {
            display: grid;
            grid-template-columns: 1fr 1.5fr auto;
            gap: 6px;
            margin-bottom: 4px;
        }
        .footer-social-row {
            grid-template-columns: 140px 1fr auto;
        }
        .btn-icon {
            width: 28px;
            height: 28px;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            background: transparent;
            color: var(--vscode-foreground);
            border: 1px solid var(--vscode-panel-border);
            border-radius: 4px;
            cursor: pointer;
            font-family: inherit;
            font-size: 13px;
            padding: 0;
        }
        .btn-icon:hover {
            background: var(--vscode-button-background);
            color: var(--vscode-button-foreground);
            border-color: var(--vscode-button-background);
        }
        .form-hint {
            display: block;
            margin-top: 4px;
            font-size: 0.78rem;
            color: var(--vscode-descriptionForeground);
        }

        /* Toolbar */
        .wizard-toolbar {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 10px 16px;
            margin-bottom: 14px;
            background: var(--vscode-editor-background);
            border: 1px solid var(--vscode-panel-border);
            border-radius: 6px;
            position: sticky;
            top: 0;
            z-index: 50;
        }
        .wizard-toolbar-title {
            font-weight: 600;
            font-size: 0.95rem;
        }
        .wizard-toolbar-actions {
            display: flex;
            gap: 4px;
        }
        .btn-link {
            background: transparent;
            color: var(--vscode-foreground);
            border: 1px solid transparent;
            padding: 6px 12px;
            font-size: 0.85rem;
            cursor: pointer;
            border-radius: 4px;
            font-family: inherit;
            transition: background 0.15s, border-color 0.15s;
        }
        .btn-link:hover {
            background: var(--vscode-toolbar-hoverBackground, color-mix(in srgb, var(--vscode-button-background) 14%, transparent));
        }
        .btn-link-muted { opacity: 0.7; }

        /* Form layout helpers */
        .form-grid-2col {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 12px;
        }
        @media (max-width: 600px) {
            .form-grid-2col { grid-template-columns: 1fr; }
        }

        /* Draft restore */
        .draft-restore {
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 12px;
            padding: 10px 14px;
            margin-bottom: 14px;
            background: color-mix(in srgb, var(--vscode-button-background) 12%, transparent);
            border: 1px solid color-mix(in srgb, var(--vscode-button-background) 30%, var(--vscode-panel-border));
            border-radius: 6px;
            font-size: 0.88rem;
        }
        .draft-restore-actions { display: flex; gap: 4px; }

        /* Accessibility panel */
        .a11y-panel {
            margin-bottom: 14px;
            background: var(--vscode-editor-background);
            border: 1px solid var(--vscode-panel-border);
            border-radius: 6px;
            overflow: hidden;
        }
        .a11y-panel-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 10px 16px;
            background: color-mix(in srgb, var(--vscode-button-background) 10%, transparent);
            border-bottom: 1px solid var(--vscode-panel-border);
            font-weight: 600;
            font-size: 0.9rem;
        }
        .a11y-results { padding: 12px 16px; max-height: 400px; overflow-y: auto; }
        .a11y-empty {
            text-align: center;
            padding: 24px 12px;
            color: var(--vscode-descriptionForeground);
            font-size: 0.9rem;
        }
        .a11y-issue {
            padding: 10px 12px;
            margin-bottom: 8px;
            border-radius: 4px;
            border-left: 3px solid;
            font-size: 0.85rem;
        }
        .a11y-issue.level-error {
            border-color: #ef4444;
            background: color-mix(in srgb, #ef4444 8%, transparent);
        }
        .a11y-issue.level-warning {
            border-color: #f59e0b;
            background: color-mix(in srgb, #f59e0b 8%, transparent);
        }
        .a11y-issue.level-info {
            border-color: #3b82f6;
            background: color-mix(in srgb, #3b82f6 6%, transparent);
        }
        .a11y-issue-header {
            display: flex;
            gap: 8px;
            align-items: center;
            margin-bottom: 4px;
            font-weight: 600;
        }
        .a11y-issue-area {
            font-size: 0.7rem;
            text-transform: uppercase;
            letter-spacing: 0.05em;
            padding: 2px 6px;
            border-radius: 999px;
            background: color-mix(in srgb, var(--vscode-foreground) 12%, transparent);
            opacity: 0.8;
        }
        .a11y-issue-detail {
            color: var(--vscode-descriptionForeground);
            line-height: 1.5;
        }

        /* Content blocks */
        .content-blocks-wrap {
            margin: 10px 0;
            padding: 10px 12px;
            background: color-mix(in srgb, var(--vscode-button-background) 7%, transparent);
            border: 1px dashed color-mix(in srgb, var(--vscode-button-background) 30%, var(--vscode-panel-border));
            border-radius: 6px;
        }
        .content-blocks-label {
            font-size: 0.82rem;
            font-weight: 600;
            margin-bottom: 8px;
            opacity: 0.85;
        }
        .content-blocks-choices {
            display: flex;
            flex-wrap: wrap;
            gap: 6px;
        }
        .content-block-chip {
            padding: 5px 11px;
            font-size: 12px;
            background: var(--vscode-editor-background);
            color: var(--vscode-foreground);
            border: 1px solid var(--vscode-panel-border);
            border-radius: 999px;
            cursor: pointer;
            transition: all 0.15s;
            font-family: inherit;
        }
        .content-block-chip:hover {
            border-color: var(--vscode-button-background);
            background: color-mix(in srgb, var(--vscode-button-background) 14%, transparent);
        }
    </style>
</head>
<body>
    <div class="wizard">
        <div class="wizard-toolbar">
            <span class="wizard-toolbar-title">📝 Конструктор сайта</span>
            <div class="wizard-toolbar-actions">
                <button type="button" class="btn-link" id="previewBtn" title="Открыть живой предпросмотр сайта">👁 Предпросмотр</button>
                <button type="button" class="btn-link" id="importBtn" title="Загрузить настройки из JSON">📂 Импорт</button>
                <button type="button" class="btn-link" id="exportBtn" title="Сохранить настройки в JSON">💾 Экспорт</button>
                <button type="button" class="btn-link" id="checkA11yBtn" title="Проверить SEO и доступность">🔍 Проверка</button>
            </div>
        </div>

        <div id="draftRestore" class="draft-restore" style="display:none;">
            <span>💡 Найден сохранённый черновик от прошлой сессии.</span>
            <div class="draft-restore-actions">
                <button type="button" class="btn-link" id="restoreDraftBtn">Восстановить</button>
                <button type="button" class="btn-link btn-link-muted" id="discardDraftBtn">Удалить</button>
            </div>
        </div>

        <div id="a11yPanel" class="a11y-panel" style="display:none;">
            <div class="a11y-panel-header">
                <span>🔍 Проверка SEO и доступности</span>
                <button type="button" class="btn-link" id="closeA11yBtn" title="Закрыть">✕</button>
            </div>
            <div id="a11yResults" class="a11y-results"></div>
        </div>

        <div class="progress" aria-label="Прогресс">
            <div class="progress-step completed" id="progress-1"></div>
            <div class="progress-step" id="progress-2"></div>
            <div class="progress-step" id="progress-3"></div>
            <div class="progress-step" id="progress-4"></div>
            <div class="progress-step" id="progress-5"></div>
            <div class="progress-step" id="progress-6"></div>
            <div class="progress-step" id="progress-7"></div>
        </div>

        <!-- Шаг 1: Название и SEO -->
        <div class="step active" id="step1">
            <h1>Шаг 1: Название сайта и SEO</h1>
            <p class="subtitle">С чего начнём — как назовём ваш сайт?</p>
            <div class="form-group">
                <label for="siteName">Название</label>
                <input type="text" id="siteName" placeholder="Например: Моя студия" maxlength="100">
                <div class="error-msg" id="siteNameError"></div>
            </div>
            <div class="checkbox-row">
                <input type="checkbox" id="darkModeToggle" checked>
                <label for="darkModeToggle">Добавить переключатель тёмной/светлой темы на сайт</label>
            </div>

            <details class="footer-detail" style="margin-top: 18px;">
                <summary>🔍 SEO и метаданные (важно для поиска и соцсетей)</summary>
                <div class="info-box" style="margin-top: 12px;">Без этих полей сайт сложно найти в Google, а при шеринге в Telegram/Facebook не будет красивого превью.</div>

                <div class="form-group">
                    <label for="seoDescription">Описание сайта <small style="opacity:0.6">(120–160 символов)</small></label>
                    <textarea id="seoDescription" rows="2" maxlength="300" placeholder="Кратко о чём сайт. Это описание видно в поисковой выдаче."></textarea>
                    <small class="form-hint" id="seoDescriptionCount">0 / рекомендуется 120–160</small>
                </div>
                <div class="form-group">
                    <label for="seoKeywords">Ключевые слова <small style="opacity:0.6">(через запятую)</small></label>
                    <input type="text" id="seoKeywords" placeholder="дизайн, веб-студия, разработка сайтов">
                </div>
                <div class="form-group">
                    <label for="seoOgImage">URL картинки для соцсетей (OG-image)</label>
                    <input type="text" id="seoOgImage" placeholder="https://example.com/og-image.jpg">
                    <small class="form-hint">Рекомендуемый размер: 1200×630px. Показывается при шеринге в Telegram, WhatsApp, Facebook.</small>
                </div>
                <div class="form-grid-2col">
                    <div class="form-group">
                        <label for="seoAuthor">Автор</label>
                        <input type="text" id="seoAuthor" placeholder="Имя или название организации">
                    </div>
                    <div class="form-group">
                        <label for="seoLang">Язык сайта</label>
                        <select id="seoLang">
                            <option value="ru">Русский (ru)</option>
                            <option value="en">English (en)</option>
                            <option value="es">Español (es)</option>
                            <option value="de">Deutsch (de)</option>
                            <option value="fr">Français (fr)</option>
                            <option value="pt">Português (pt)</option>
                            <option value="it">Italiano (it)</option>
                            <option value="zh">中文 (zh)</option>
                            <option value="ja">日本語 (ja)</option>
                        </select>
                    </div>
                </div>
                <div class="form-group">
                    <label for="seoCanonicalUrl">Canonical URL <small style="opacity:0.6">(если сайт уже опубликован)</small></label>
                    <input type="text" id="seoCanonicalUrl" placeholder="https://mysite.com">
                </div>
                <div class="form-group">
                    <label for="seoFavicon">URL favicon <small style="opacity:0.6">(или оставьте пустым — будет круг в цвете темы)</small></label>
                    <input type="text" id="seoFavicon" placeholder="https://example.com/favicon.ico или /favicon.png">
                </div>
                <div class="form-group">
                    <label for="seoRobots">Индексация</label>
                    <select id="seoRobots">
                        <option value="index, follow">Открыт для всех (index, follow)</option>
                        <option value="noindex, nofollow">Закрыт от поисковиков (noindex, nofollow)</option>
                        <option value="index, nofollow">Индексировать, но не переходить по ссылкам</option>
                    </select>
                </div>
            </details>

            <details class="footer-detail">
                <summary>🍪 Cookie-баннер</summary>
                <div class="info-box" style="margin-top: 12px;">Необходим для соответствия GDPR и ФЗ-152, если на сайте есть аналитика, формы или другие cookie.</div>

                <label class="checkbox-row" style="margin-top: 10px;">
                    <input type="checkbox" id="cookieEnabled">
                    <span>Включить cookie-баннер на сайте</span>
                </label>

                <div id="cookieOptions" style="display: none; margin-top: 14px;">
                    <h3 style="margin-bottom: 10px; font-size: 0.95rem;">Стиль баннера</h3>
                    <div class="effect-grid" id="cookieStyleGrid"></div>

                    <div class="form-group" style="margin-top: 12px;">
                        <label for="cookieMessage">Текст сообщения</label>
                        <textarea id="cookieMessage" rows="2" placeholder="Мы используем cookie для улучшения работы сайта…"></textarea>
                    </div>
                    <div class="form-grid-2col">
                        <div class="form-group">
                            <label for="cookieAcceptText">Текст кнопки «Принять»</label>
                            <input type="text" id="cookieAcceptText" placeholder="Принять">
                        </div>
                        <div class="form-group">
                            <label for="cookieDeclineText">Текст кнопки «Отказаться»</label>
                            <input type="text" id="cookieDeclineText" placeholder="Отказаться">
                        </div>
                    </div>
                    <div class="form-group">
                        <label for="cookiePrivacyUrl">Ссылка на политику конфиденциальности</label>
                        <input type="text" id="cookiePrivacyUrl" placeholder="https://example.com/privacy">
                    </div>
                </div>
            </details>

            <details class="footer-detail">
                <summary>🔌 Интеграции (аналитика, связь, карты)</summary>
                <div class="info-box" style="margin-top: 12px;">Подключите счётчики посещаемости и кнопку быстрой связи — без них сложно понять, кто заходит на сайт и как с вами связаться в один клик.</div>

                <h3 style="margin: 16px 0 10px; font-size: 0.95rem;">📈 Аналитика</h3>
                <div class="form-grid-2col">
                    <div class="form-group">
                        <label for="gaTrackingId">Google Analytics ID</label>
                        <input type="text" id="gaTrackingId" placeholder="G-XXXXXXXXXX">
                    </div>
                    <div class="form-group">
                        <label for="yandexMetrikaId">Яндекс.Метрика — номер счётчика</label>
                        <input type="text" id="yandexMetrikaId" placeholder="12345678">
                    </div>
                </div>

                <h3 style="margin: 20px 0 10px; font-size: 0.95rem;">💬 Плавающая кнопка связи</h3>
                <label class="checkbox-row">
                    <input type="checkbox" id="contactButtonEnabled">
                    <span>Показывать кнопку быстрой связи на сайте</span>
                </label>
                <div id="contactButtonOptions" style="display: none; margin-top: 14px;">
                    <div class="form-grid-2col">
                        <div class="form-group">
                            <label for="contactButtonType">Мессенджер</label>
                            <select id="contactButtonType">
                                <option value="whatsapp">WhatsApp</option>
                                <option value="telegram">Telegram</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label for="contactButtonPosition">Положение на экране</label>
                            <select id="contactButtonPosition">
                                <option value="bottom-right">Справа внизу</option>
                                <option value="bottom-left">Слева внизу</option>
                            </select>
                        </div>
                    </div>
                    <div class="form-group">
                        <label for="contactButtonValue" id="contactButtonValueLabel">Номер телефона (с кодом страны, без пробелов)</label>
                        <input type="text" id="contactButtonValue" placeholder="+79991234567">
                    </div>
                    <div class="form-group">
                        <label for="contactButtonMessage">Приветственное сообщение (только для WhatsApp)</label>
                        <input type="text" id="contactButtonMessage" placeholder="Здравствуйте! Хочу узнать подробнее...">
                    </div>
                </div>
            </details>

            <div class="button-group">
                <button class="btn btn-primary" data-action="next" data-step="2">Далее →</button>
            </div>
        </div>

        <!-- Шаг 2: Стилевой пресет -->
        <div class="step" id="step2">
            <h1>Шаг 2: Стиль дизайна</h1>
            <p class="subtitle">Какой общий «характер» вам ближе?</p>
            <div class="style-grid" id="styleGrid"></div>
            <div class="button-group">
                <button class="btn btn-secondary" data-action="prev" data-step="1">← Назад</button>
                <button class="btn btn-primary" data-action="next" data-step="3">Далее →</button>
            </div>
        </div>

        <!-- Шаг 3: Цветовая тема -->
        <div class="step" id="step3">
            <h1>Шаг 3: Цветовая тема</h1>
            <p class="subtitle">Выберите готовую палитру или настройте свою на последнем шаге</p>
            <div class="themes-grid" id="themesGrid"></div>
            <div class="button-group">
                <button class="btn btn-secondary" data-action="prev" data-step="2">← Назад</button>
                <button class="btn btn-primary" data-action="next" data-step="4">Далее →</button>
            </div>
        </div>

        <!-- Шаг 4: Шрифт -->
        <div class="step" id="step4">
            <h1>Шаг 4: Типографика</h1>
            <p class="subtitle">Шрифт задаёт настроение — выберите подходящий</p>
            <div class="info-box">Шрифты загружаются с Google Fonts — нужен интернет при первом открытии сайта.</div>
            <div class="fonts-grid" id="fontsGrid"></div>
            <div class="button-group">
                <button class="btn btn-secondary" data-action="prev" data-step="3">← Назад</button>
                <button class="btn btn-primary" data-action="next" data-step="5">Далее →</button>
            </div>
        </div>

        <!-- Шаг 5: Секции -->
        <div class="step" id="step5">
            <h1>Шаг 5: Секции сайта</h1>
            <p class="subtitle">Соберите страницу из блоков или начните с готового шаблона для вашей отрасли.</p>

            <div class="form-group">
                <label>🎚 Уровень проработки сайта</label>
                <p class="form-hint" style="margin: 4px 0 10px;">Задаёт, насколько проработанным будет сайт: набор блоков один и тот же, но их оформление, шрифт, анимации и эффекты курсора/карточек становятся глубже. Если секции уже есть — уровень обновит только стиль, шрифт, анимации и эффекты, не тронув блоки.</p>
                <div class="industry-grid" id="complexityGrid"></div>
            </div>

            <details class="industry-templates-block">
                <summary class="industry-templates-summary">⚡ Быстрый старт: готовые шаблоны для отраслей</summary>
                <div class="info-box" style="margin-top: 12px;">Шаблон заменит текущий набор секций, тему, стиль и шрифт на оптимальные для выбранной отрасли. Все настройки потом можно поменять.</div>
                <div class="industry-grid" id="industryGrid"></div>
            </details>

            <div class="add-section-row" style="margin-top: 20px;">
                <select id="sectionType">
                    <optgroup label="Основные">
                        <option value="hero">🚀 Hero — главный экран</option>
                        <option value="about">📖 О нас</option>
                        <option value="services">💼 Услуги</option>
                        <option value="features">✨ Возможности</option>
                        <option value="process">🛤 Процесс / Шаги</option>
                    </optgroup>
                    <optgroup label="Контент">
                        <option value="gallery">🖼 Галерея</option>
                        <option value="video">▶ Видео</option>
                        <option value="blog">📰 Блог</option>
                        <option value="timeline">📅 Таймлайн / История</option>
                        <option value="testimonials">💬 Отзывы</option>
                        <option value="team">👥 Команда</option>
                        <option value="stats">📊 Статистика</option>
                        <option value="faq">❓ FAQ</option>
                        <option value="partners">🤝 Партнёры / Бренды</option>
                        <option value="awards">🏆 Награды</option>
                        <option value="comparison">⚖ Сравнение</option>
                    </optgroup>
                    <optgroup label="Коммерческие и связь">
                        <option value="pricing">💰 Тарифы</option>
                        <option value="cta">⚡ Призыв к действию</option>
                        <option value="banner">📢 Баннер / Объявление</option>
                        <option value="countdown">⏳ Обратный отсчёт</option>
                        <option value="form">📝 Форма с полями</option>
                        <option value="contact">📞 Контакты</option>
                        <option value="locations">📍 Адреса / Локации</option>
                        <option value="newsletter">✉ Подписка на рассылку</option>
                        <option value="social">🌐 Социальные сети</option>
                    </optgroup>
                </select>
                <button class="btn btn-primary btn-small" id="addSectionBtn">+ Добавить</button>
            </div>

            <div id="sectionsList" style="margin-top: 14px;"></div>
            <div class="error-msg" id="sectionsError"></div>

            <div class="button-group">
                <button class="btn btn-secondary" data-action="prev" data-step="4">← Назад</button>
                <button class="btn btn-primary" data-action="next" data-step="6">Далее →</button>
            </div>
        </div>

        <!-- Шаг 6: Цвета -->
        <div class="step" id="step6">
            <h1>Шаг 6: Точная настройка цветов</h1>
            <p class="subtitle">Цвета подставлены из выбранной темы — можно подкорректировать или оставить как есть</p>

            <h3 style="margin-bottom: 12px; font-size: 1rem;">Светлая палитра</h3>
            <div class="color-picker-group">
                <div class="color-item"><label for="colorPrimary">Основной</label><input type="color" id="colorPrimary" value="#3498db"></div>
                <div class="color-item"><label for="colorSecondary">Вторичный</label><input type="color" id="colorSecondary" value="#2c3e50"></div>
                <div class="color-item"><label for="colorAccent">Акцентный</label><input type="color" id="colorAccent" value="#e74c3c"></div>
                <div class="color-item"><label for="colorBackground">Фон</label><input type="color" id="colorBackground" value="#ffffff"></div>
                <div class="color-item"><label for="colorText">Текст</label><input type="color" id="colorText" value="#1a1a1a"></div>
            </div>

            <div class="button-group">
                <button class="btn btn-secondary" data-action="prev" data-step="5">← Назад</button>
                <button class="btn btn-primary" data-action="next" data-step="7">Далее →</button>
            </div>
        </div>

        <!-- Шаг 7: Финальные настройки (футер, анимации) -->
        <div class="step" id="step7">
            <h1>Шаг 7: Финальные настройки</h1>
            <p class="subtitle">Настройте футер и поведение анимаций — и сайт готов</p>

            <h3 style="margin-bottom: 10px; font-size: 1rem;">🦶 Раскладка футера</h3>
            <div class="footer-layout-grid" id="footerLayoutGrid"></div>

            <div id="footerExtra" style="display: none; margin-top: 20px;">
                <details class="footer-detail" open>
                    <summary>📞 Описание (только для расширенного футера)</summary>
                    <div class="form-group" style="margin-top: 12px;">
                        <label for="footerAbout">Краткое описание компании</label>
                        <textarea id="footerAbout" rows="2" placeholder="Например: Мы создаём цифровые продукты для бизнеса"></textarea>
                    </div>
                </details>

                <details class="footer-detail" open>
                    <summary>🔗 Колонки со ссылками</summary>
                    <div id="footerColumnsEditor" style="margin-top: 12px;"></div>
                    <button type="button" class="btn btn-secondary btn-small" id="addFooterColumnBtn" style="margin-top: 8px;">+ Добавить колонку</button>
                </details>

                <details class="footer-detail" open>
                    <summary>🌐 Социальные сети</summary>
                    <div id="footerSocialsEditor" style="margin-top: 12px;"></div>
                    <button type="button" class="btn btn-secondary btn-small" id="addFooterSocialBtn" style="margin-top: 8px;">+ Добавить соцсеть</button>
                </details>
            </div>

            <div class="form-group" style="margin-top: 20px;">
                <label for="footerCopyright">Текст копирайта</label>
                <input type="text" id="footerCopyright" placeholder="© 2026 Моя компания. Все права защищены.">
                <small class="form-hint">Оставьте пустым для автоматического: © год · название сайта · все права защищены</small>
            </div>

            <h3 style="margin: 24px 0 10px; font-size: 1rem;">✨ Анимации (общая скорость)</h3>
            <div class="anim-grid" id="animGrid"></div>

            <details class="footer-detail" style="margin-top: 18px;">
                <summary>🎬 Тип появления при скролле</summary>
                <p class="form-hint" style="margin: 8px 0;">Как именно элементы появляются по мере прокрутки страницы</p>
                <div class="effect-grid" id="scrollAnimGrid"></div>
            </details>

            <details class="footer-detail">
                <summary>🖱 Курсор</summary>
                <p class="form-hint" style="margin: 8px 0;">Внешний вид курсора на сайте</p>
                <div class="effect-grid" id="cursorGrid"></div>
                <div id="cursorEmojiWrap" class="form-group" style="display: none; margin-top: 12px;">
                    <label for="cursorEmoji">Эмодзи для курсора</label>
                    <input type="text" id="cursorEmoji" maxlength="4" placeholder="✨" style="width: 80px; font-size: 1.5rem; text-align: center;">
                    <small class="form-hint">Введите один эмодзи (например 👆, 🎯, 🪄, ✨, 💫)</small>
                </div>
            </details>

            <details class="footer-detail">
                <summary>🎨 Эффекты при наведении</summary>
                <p class="form-hint" style="margin: 8px 0;">Как реагируют карточки и кнопки на наведение мыши</p>
                <div class="effect-grid" id="hoverGrid"></div>
            </details>

            <details class="footer-detail">
                <summary>💎 Стиль карточек</summary>
                <p class="form-hint" style="margin: 8px 0;">Внешний вид поверхностей: плоский, стеклянный или объёмный</p>
                <div class="effect-grid" id="cardGrid"></div>
            </details>

            <details class="footer-detail">
                <summary>🌌 Глобальный фон сайта</summary>
                <p class="form-hint" style="margin: 8px 0;">Декоративный фон под всем содержимым. Для отдельных секций фон задаётся в редакторе секций.</p>
                <div class="bg-grid" id="bgGrid"></div>
            </details>

            <details class="footer-detail">
                <summary>🏞 Дополнительно</summary>
                <label class="checkbox-row" style="margin-top: 10px;">
                    <input type="checkbox" id="parallaxToggle" checked>
                    <span>Включить parallax-эффект в hero-секции</span>
                </label>
                <small class="form-hint" style="display: block; margin-top: 4px;">Декоративные blob-фигуры будут двигаться при прокрутке</small>

                <label class="checkbox-row" style="margin-top: 14px;">
                    <input type="checkbox" id="scrollProgressToggle">
                    <span>Показывать полосу прогресса прокрутки страницы</span>
                </label>
                <small class="form-hint" style="display: block; margin-top: 4px;">Тонкая цветная полоса вверху экрана, заполняющаяся по мере прокрутки</small>
            </details>

            <div class="button-group">
                <button class="btn btn-secondary" data-action="prev" data-step="6">← Назад</button>
                <button class="btn btn-primary" id="generateBtn">✨ Создать сайт</button>
            </div>
        </div>
    </div>

    <script nonce="${nonce}">
        (function () {
            'use strict';
            const vscode = acquireVsCodeApi();
            const THEMES = ${themesJson};
            const FONTS = ${fontsJson};
            const STYLES = ${stylesJson};
            const INDUSTRY = ${industryJson};
            const COMPLEXITY_LEVELS = ${complexityLevelsJson};
            const FOOTER_LAYOUTS = ${footerLayoutsJson};
            const ANIM_PRESETS = ${animPresetsJson};
            const FORM_PRESETS = ${formPresetsJson};
            const CURSOR_PRESETS = ${cursorPresetsJson};
            const SCROLL_ANIMS = ${scrollAnimsJson};
            const HOVER_EFFECTS = ${hoverEffectsJson};
            const CARD_EFFECTS = ${cardEffectsJson};
            const BG_PRESETS = ${bgPresetsJson};
            const COOKIE_STYLES = ${cookieStylesJson};
            const CONTENT_BLOCKS = ${contentBlocksJson};

            let state = {
                siteName: '',
                stylePreset: 'modern',
                theme: 'modern',
                fontPreset: 'sans',
                darkModeToggle: true,
                sections: [],
                colors: { primary: '#3498db', secondary: '#2c3e50', accent: '#e74c3c', background: '#ffffff', text: '#1a1a1a' },
                footer: {
                    layout: 'simple',
                    about: '',
                    copyright: '',
                    columns: [],
                    socials: []
                },
                animation: { preset: 'on' },
                effects: {
                    cursor: 'default',
                    cursorEmoji: '✨',
                    scrollAnimation: 'fade-up',
                    hover: 'lift',
                    cards: 'flat',
                    parallax: true,
                    scrollProgress: false
                },
                siteBackground: 'none',
                seo: {
                    description: '',
                    keywords: '',
                    author: '',
                    ogImage: '',
                    canonicalUrl: '',
                    favicon: '',
                    lang: 'ru',
                    robots: 'index, follow'
                },
                cookie: {
                    enabled: false,
                    style: 'banner',
                    message: '',
                    acceptText: '',
                    declineText: '',
                    privacyUrl: ''
                },
                integrations: {
                    analytics: { gaId: '', yandexMetrikaId: '' },
                    contactButton: { enabled: false, type: 'whatsapp', value: '', message: '', position: 'bottom-right' }
                }
            };

            let currentStep = 1;
            let sectionCounter = 0;
            let isGenerating = false;

            const LAYOUT_OPTIONS = {
                hero: [
                    { id: 'centered', label: 'По центру (классика)' },
                    { id: 'split-left', label: 'Сплит: текст слева' },
                    { id: 'split-right', label: 'Сплит: текст справа' },
                    { id: 'minimal', label: 'Минимал (без эффектов)' },
                    { id: 'video-bg', label: 'Видео-фон (YouTube/Vimeo)' }
                ],
                about: [
                    { id: 'centered', label: 'По центру (классика)' },
                    { id: 'two-column', label: 'Две колонки' },
                    { id: 'with-image', label: 'С изображением сбоку' }
                ],
                services: [
                    { id: 'cards-grid', label: 'Карточки (сетка)' },
                    { id: 'list-icons', label: 'Список с иконками' },
                    { id: 'numbered', label: 'Пронумерованный список' },
                    { id: 'compact', label: 'Компактные плитки' }
                ],
                features: [
                    { id: 'grid', label: 'Сетка (классика)' },
                    { id: 'alternating', label: 'Чередующиеся блоки' },
                    { id: 'icon-list', label: 'Горизонтальный список' }
                ],
                pricing: [
                    { id: 'cards', label: 'Карточки (классика)' },
                    { id: 'minimal', label: 'Минималистичный' },
                    { id: 'comparison', label: 'Сравнительная таблица' },
                    { id: 'toggle', label: 'Переключатель Месяц/Год' }
                ],
                team: [
                    { id: 'grid', label: 'Сетка карточек' },
                    { id: 'cards-detailed', label: 'Подробные карточки' },
                    { id: 'compact-row', label: 'Компактный ряд' }
                ],
                testimonials: [
                    { id: 'grid', label: 'Сетка отзывов' },
                    { id: 'single-large', label: 'Один крупный (карусель)' },
                    { id: 'compact', label: 'Компактные плитки' }
                ],
                cta: [
                    { id: 'centered', label: 'По центру (классика)' },
                    { id: 'split', label: 'Сплит (текст + кнопка)' },
                    { id: 'banner', label: 'Узкий баннер' }
                ],
                gallery: [
                    { id: 'grid', label: 'Равная сетка' },
                    { id: 'masonry', label: 'Masonry (разная высота)' },
                    { id: 'showcase', label: 'Showcase (1 крупная + миниатюры)' }
                ],
                process: [
                    { id: 'steps', label: 'Шаги (горизонтально)' },
                    { id: 'vertical', label: 'Вертикальный список' }
                ]
            };

            const SECTION_META = {
                hero:        { icon: '🚀', label: 'Hero',         fields: ['title', 'subtitle', 'badge', 'buttonText', 'buttonTextSecondary', 'videoUrl'], defaultLayout: 'centered' },
                about:       { icon: '📖', label: 'О нас',        fields: ['eyebrow', 'title', 'content'], defaultLayout: 'centered' },
                services:    { icon: '💼', label: 'Услуги',       fields: ['title'], defaultLayout: 'cards-grid', repeater: { key: 'items', fields: ['title', 'description'], defaults: [{title:'Услуга 1', description:'Описание'}, {title:'Услуга 2', description:'Описание'}, {title:'Услуга 3', description:'Описание'}] } },
                features:    { icon: '✨', label: 'Возможности',  fields: ['title'], defaultLayout: 'grid', repeater: { key: 'items', fields: ['icon', 'title', 'description'], defaults: [{icon:'🚀',title:'Быстро',description:'Молниеносная скорость'}, {icon:'🔒',title:'Безопасно',description:'Надёжная защита'}, {icon:'💡',title:'Просто',description:'Интуитивный интерфейс'}] } },
                gallery:     { icon: '🖼', label: 'Галерея',      fields: ['title'], defaultLayout: 'grid', repeater: { key: 'items', fields: ['label', 'url'], defaults: [{label:'Изображение 1'},{label:'Изображение 2'},{label:'Изображение 3'},{label:'Изображение 4'}] } },
                video:       { icon: '▶',  label: 'Видео',        fields: ['title', 'subtitle', 'videoUrl'] },
                blog:        { icon: '📰', label: 'Блог',         fields: ['title'], repeater: { key: 'items', fields: ['title', 'excerpt', 'date', 'category'], defaults: [{title:'Заголовок статьи',excerpt:'Краткое описание статьи',date:'1 мая 2026',category:'Категория'}] } },
                timeline:    { icon: '📅', label: 'Таймлайн',     fields: ['title'], repeater: { key: 'items', fields: ['date', 'title', 'description'], defaults: [{date:'2024',title:'Событие',description:'Что произошло'},{date:'2025',title:'Событие',description:'Что произошло'},{date:'2026',title:'Событие',description:'Что произошло'}] } },
                testimonials:{ icon: '💬', label: 'Отзывы',       fields: ['title'], defaultLayout: 'grid', repeater: { key: 'items', fields: ['text', 'name', 'role'], defaults: [{text:'Отличный сервис!',name:'Иван Иванов',role:'CEO'},{text:'Профессиональный подход',name:'Мария Петрова',role:'Директор'}] } },
                team:        { icon: '👥', label: 'Команда',      fields: ['title'], defaultLayout: 'grid', repeater: { key: 'items', fields: ['name', 'role', 'bio'], defaults: [{name:'Анна Смирнова',role:'Дизайнер',bio:'Описание'},{name:'Дмитрий Волков',role:'Разработчик',bio:'Описание'}] } },
                stats:       { icon: '📊', label: 'Статистика',   fields: ['title'], repeater: { key: 'items', fields: ['value', 'label', 'suffix'], defaults: [{value:'1000',label:'Клиентов',suffix:'+'},{value:'50',label:'Проектов',suffix:'+'},{value:'99',label:'Удовлетворённость',suffix:'%'}] } },
                faq:         { icon: '❓', label: 'FAQ',          fields: ['title'], repeater: { key: 'items', fields: ['question', 'answer'], defaults: [{question:'Вопрос 1?',answer:'Ответ на вопрос 1'},{question:'Вопрос 2?',answer:'Ответ на вопрос 2'}] } },
                partners:    { icon: '🤝', label: 'Партнёры',     fields: ['title'], repeater: { key: 'items', fields: ['name', 'logo'], defaults: [{name:'Acme'},{name:'TechCorp'},{name:'StartupX'}] } },
                pricing:     { icon: '💰', label: 'Тарифы',       fields: ['title'], defaultLayout: 'cards', repeater: { key: 'items', fields: ['name', 'price', 'priceYearly', 'period', 'features', 'featured'], defaults: [{name:'Базовый',price:'$9',priceYearly:'$90',period:'/мес',features:'Функция 1\\nФункция 2\\nФункция 3'},{name:'Pro',price:'$29',priceYearly:'$290',period:'/мес',features:'Всё из Базового\\nФункция 4\\nФункция 5',featured:true},{name:'Корпоративный',price:'$99',priceYearly:'$990',period:'/мес',features:'Всё из Pro\\nФункция 6\\nПриоритет'}] } },
                cta:         { icon: '⚡', label: 'Призыв',       fields: ['title', 'subtitle', 'buttonText', 'buttonTextSecondary'], defaultLayout: 'centered' },
                form:        { icon: '📝', label: 'Форма',        fields: ['eyebrow', 'title', 'subtitle', 'buttonText', 'recipientEmail'], repeater: { key: 'fields', fields: ['label', 'name', 'type', 'required', 'placeholder', 'options', 'min', 'max', 'step', 'pattern', 'errorMessage', 'accept'], defaults: [{label:'Имя',name:'name',type:'text',required:true,placeholder:'Ваше имя'},{label:'Email',name:'email',type:'email',required:true,placeholder:'you@example.com'},{label:'Сообщение',name:'message',type:'textarea',required:true,placeholder:'Расскажите подробнее'}] } },
                contact:     { icon: '📞', label: 'Контакты',     fields: ['title', 'recipientEmail'] },
                newsletter:  { icon: '✉', label: 'Рассылка',     fields: ['title', 'subtitle', 'placeholder', 'buttonText', 'recipientEmail'] },
                social:      { icon: '🌐', label: 'Соцсети',      fields: ['title', 'twitter', 'instagram', 'youtube', 'telegram', 'linkedin', 'github'] },
                // ===== Новые секции =====
                process:     { icon: '🛤', label: 'Процесс',      fields: ['title'], defaultLayout: 'steps', repeater: { key: 'items', fields: ['title', 'description'], defaults: [{title:'Заявка',description:'Вы оставляете заявку'},{title:'Обсуждение',description:'Связываемся и обсуждаем детали'},{title:'Работа',description:'Выполняем задачу'},{title:'Результат',description:'Передаём готовый результат'}] } },
                comparison:  { icon: '⚖', label: 'Сравнение',     fields: ['title', 'usLabel', 'themLabel'], repeater: { key: 'items', fields: ['feature', 'us', 'them'], defaults: [{feature:'Время доставки',us:'1-2 дня',them:'5-7 дней'},{feature:'Гарантия',us:'2 года',them:'6 месяцев'},{feature:'Поддержка 24/7',us:'Да',them:'Только в рабочее время'}] } },
                banner:      { icon: '📢', label: 'Баннер',       fields: ['title', 'subtitle', 'buttonText'] },
                locations:   { icon: '📍', label: 'Локации',      fields: ['title'], repeater: { key: 'items', fields: ['name', 'address', 'phone', 'hours', 'mapEmbedUrl'], defaults: [{name:'Главный офис',address:'г. Москва, ул. Тверская, 1',phone:'+7 (495) 123-45-67',hours:'Пн-Пт: 9:00-19:00'},{name:'Филиал',address:'г. Санкт-Петербург, Невский пр., 50',phone:'+7 (812) 765-43-21',hours:'Пн-Пт: 10:00-20:00'}] } },
                awards:      { icon: '🏆', label: 'Награды',      fields: ['title'], repeater: { key: 'items', fields: ['year', 'title', 'org'], defaults: [{year:'2025',title:'Лучший сервис года',org:'Industry Awards'},{year:'2024',title:'Премия за инновации',org:'Tech Summit'}] } },
                countdown:   { icon: '⏳', label: 'Обратный отсчёт', fields: ['title', 'subtitle', 'targetDate', 'buttonText'] }
            };

            const FIELD_LABELS = {
                title: 'Заголовок', subtitle: 'Подзаголовок', badge: 'Бейдж сверху',
                buttonText: 'Текст кнопки', buttonTextSecondary: 'Текст второй кнопки',
                eyebrow: 'Надзаголовок', content: 'Текст', description: 'Описание',
                videoUrl: 'Ссылка на YouTube/Vimeo', name: 'Имя', role: 'Должность',
                bio: 'Краткая биография', text: 'Текст отзыва', value: 'Значение', label: 'Подпись',
                suffix: 'Суффикс (например +, %)', date: 'Дата', category: 'Категория', excerpt: 'Краткое описание',
                question: 'Вопрос', answer: 'Ответ', icon: 'Иконка/эмодзи', url: 'URL изображения',
                logo: 'URL логотипа', price: 'Цена', period: 'Период', features: 'Список фич (по строкам)',
                featured: 'Выделить как популярный', type: 'Тип поля', required: 'Обязательное', placeholder: 'Подсказка',
                twitter: 'Twitter / X', instagram: 'Instagram', youtube: 'YouTube',
                telegram: 'Telegram', linkedin: 'LinkedIn', github: 'GitHub',
                // Новые поля
                feature: 'Что сравниваем', us: 'У нас', them: 'У других',
                usLabel: 'Подпись «нас»', themLabel: 'Подпись «их»',
                address: 'Адрес', phone: 'Телефон', hours: 'Часы работы',
                mapEmbedUrl: 'Ссылка на встраивание карты (Google Maps → Поделиться → Встроить карту → скопировать src из iframe)',
                year: 'Год', org: 'Кто вручил',
                priceYearly: 'Цена за год (для переключателя Месяц/Год)',
                targetDate: 'Дата и время окончания',
                // Поля валидации/настройки форм
                options: 'Варианты (для select/radio/checkboxes)',
                min: 'Мин. значение / длина',
                max: 'Макс. значение / длина (или кол-во звёзд для rating)',
                step: 'Шаг (для range)',
                pattern: 'Регулярное выражение (валидация)',
                errorMessage: 'Сообщение об ошибке',
                accept: 'Допустимые типы файлов (например image/*)',
                recipientEmail: 'Email для получения сообщений (откроется почтовый клиент посетителя при отправке)'
            };

            // ===== Helpers =====
            function $(id) { return document.getElementById(id); }
            function showError(id, msg) { const el = $(id); if (el) el.textContent = msg || ''; }

            // ===== Рендер шага 2: стилевые пресеты =====
            function renderStyles() {
                const grid = $('styleGrid');
                grid.innerHTML = '';
                Object.keys(STYLES).forEach(function (key) {
                    const s = STYLES[key];
                    const card = document.createElement('button');
                    card.type = 'button';
                    card.className = 'choice-card' + (key === state.stylePreset ? ' selected' : '');
                    card.dataset.style = key;

                    // Превью пресета — три фигуры с разными радиусами
                    const preview = document.createElement('div');
                    preview.className = 'style-preset-preview';
                    for (let i = 0; i < 3; i++) {
                        const shape = document.createElement('div');
                        shape.className = 'shape';
                        shape.style.flex = '1';
                        shape.style.borderRadius = s.radius;
                        if (key === 'bold') shape.style.border = '2px solid currentColor';
                        if (key === 'modern') shape.style.background = 'linear-gradient(135deg, var(--vscode-button-background), var(--vscode-textLink-foreground, var(--vscode-button-background)))';
                        preview.appendChild(shape);
                    }
                    card.appendChild(preview);

                    const title = document.createElement('div');
                    title.className = 'choice-title';
                    title.textContent = s.label;
                    card.appendChild(title);

                    const desc = document.createElement('div');
                    desc.className = 'choice-desc';
                    desc.textContent = s.description;
                    card.appendChild(desc);

                    card.addEventListener('click', function () {
                        state.stylePreset = key;
                        renderStyles();
                    });
                    grid.appendChild(card);
                });
            }

            // ===== Рендер шага 3: темы =====
            function renderThemes() {
                const grid = $('themesGrid');
                grid.innerHTML = '';
                const themeKeys = Object.keys(THEMES);
                themeKeys.forEach(function (key) {
                    const t = THEMES[key];
                    const card = document.createElement('button');
                    card.type = 'button';
                    card.className = 'choice-card' + (key === state.theme ? ' selected' : '');

                    const preview = document.createElement('div');
                    preview.className = 'theme-preview';
                    [t.primary, t.secondary, t.accent, t.background].forEach(function (c) {
                        const d = document.createElement('div');
                        d.className = 'theme-color';
                        d.style.background = c;
                        preview.appendChild(d);
                    });
                    card.appendChild(preview);

                    const title = document.createElement('div');
                    title.className = 'choice-title';
                    title.textContent = t.label;
                    card.appendChild(title);

                    card.addEventListener('click', function () {
                        state.theme = key;
                        // Подставляем цвета темы в state и в инпуты
                        state.colors.primary = t.primary;
                        state.colors.secondary = t.secondary;
                        state.colors.accent = t.accent;
                        state.colors.background = t.background;
                        state.colors.text = t.text;
                        $('colorPrimary').value = t.primary;
                        $('colorSecondary').value = t.secondary;
                        $('colorAccent').value = t.accent;
                        $('colorBackground').value = t.background;
                        $('colorText').value = t.text;
                        renderThemes();
                    });
                    grid.appendChild(card);
                });
            }

            // ===== Рендер шага 4: шрифты =====
            function renderFonts() {
                const grid = $('fontsGrid');
                grid.innerHTML = '';
                Object.keys(FONTS).forEach(function (key) {
                    const f = FONTS[key];
                    const card = document.createElement('button');
                    card.type = 'button';
                    card.className = 'choice-card' + (key === state.fontPreset ? ' selected' : '');

                    const preview = document.createElement('div');
                    preview.className = 'font-preview';
                    preview.style.fontFamily = "'" + f.heading + "', sans-serif";
                    preview.textContent = 'Aa Заголовок';
                    card.appendChild(preview);

                    const sample = document.createElement('div');
                    sample.className = 'font-preview-sample';
                    sample.style.fontFamily = "'" + f.body + "', sans-serif";
                    sample.textContent = 'Это пример обычного текста, которым будут писаться абзацы на сайте.';
                    card.appendChild(sample);

                    const title = document.createElement('div');
                    title.className = 'choice-title';
                    title.textContent = f.label;
                    card.appendChild(title);

                    card.addEventListener('click', function () {
                        state.fontPreset = key;
                        // Лениво подгружаем шрифт для превью
                        ensureFontLoaded(f);
                        renderFonts();
                    });

                    // Сразу загружаем шрифт для превью
                    ensureFontLoaded(f);

                    grid.appendChild(card);
                });
            }

            const loadedFonts = new Set();
            function ensureFontLoaded(font) {
                const key = font.import;
                if (loadedFonts.has(key)) return;
                loadedFonts.add(key);
                const link = document.createElement('link');
                link.rel = 'stylesheet';
                link.href = 'https://fonts.googleapis.com/css2?family=' + font.import + '&display=swap';
                document.head.appendChild(link);
            }

            // ===== Рендер шага 5: секции =====
            // ===== Industry templates (быстрый старт) =====
            // ===== Раскладка футера =====
            function renderFooterLayouts() {
                const grid = $('footerLayoutGrid');
                if (!grid) return;
                grid.innerHTML = '';
                Object.keys(FOOTER_LAYOUTS).forEach(function (key) {
                    const cfg = FOOTER_LAYOUTS[key];
                    const card = document.createElement('button');
                    card.type = 'button';
                    card.className = 'choice-card' + (state.footer.layout === key ? ' selected' : '');
                    card.innerHTML = '<div class="choice-card-title">' + escapeForAttr(cfg.label) + '</div>' +
                        '<div class="choice-card-desc">' + escapeForAttr(cfg.description) + '</div>';
                    card.addEventListener('click', function () {
                        state.footer.layout = key;
                        renderFooterLayouts();
                        updateFooterExtra();
                    });
                    grid.appendChild(card);
                });
                updateFooterExtra();
            }

            function updateFooterExtra() {
                const extra = $('footerExtra');
                if (!extra) return;
                // Простой футер — без колонок/соцсетей/описания
                extra.style.display = (state.footer.layout === 'simple') ? 'none' : 'block';
                // "About" — только для rich
                const aboutDetail = document.querySelector('#footerExtra .footer-detail:first-of-type');
                if (aboutDetail) aboutDetail.style.display = (state.footer.layout === 'rich') ? '' : 'none';
                renderFooterColumns();
                renderFooterSocials();
            }

            function renderFooterColumns() {
                const wrap = $('footerColumnsEditor');
                if (!wrap) return;
                wrap.innerHTML = '';
                if (!state.footer.columns || state.footer.columns.length === 0) {
                    const hint = document.createElement('div');
                    hint.className = 'form-hint';
                    hint.textContent = 'Колонок пока нет. Добавьте «Услуги», «Компания», «Помощь» и т.п.';
                    wrap.appendChild(hint);
                    return;
                }
                state.footer.columns.forEach(function (col, ci) {
                    const block = document.createElement('div');
                    block.className = 'footer-column-block';

                    const titleRow = document.createElement('div');
                    titleRow.className = 'footer-column-title-row';
                    const titleInput = document.createElement('input');
                    titleInput.type = 'text';
                    titleInput.placeholder = 'Название колонки';
                    titleInput.value = col.title || '';
                    titleInput.addEventListener('input', function () { col.title = this.value; });
                    titleRow.appendChild(titleInput);

                    const removeBtn = document.createElement('button');
                    removeBtn.type = 'button';
                    removeBtn.className = 'btn-icon';
                    removeBtn.title = 'Удалить колонку';
                    removeBtn.textContent = '✕';
                    removeBtn.addEventListener('click', function () {
                        state.footer.columns.splice(ci, 1);
                        renderFooterColumns();
                    });
                    titleRow.appendChild(removeBtn);
                    block.appendChild(titleRow);

                    const linksWrap = document.createElement('div');
                    linksWrap.className = 'footer-links-wrap';
                    if (!col.links) col.links = [];
                    col.links.forEach(function (link, li) {
                        const row = document.createElement('div');
                        row.className = 'footer-link-row';
                        const labelInp = document.createElement('input');
                        labelInp.type = 'text';
                        labelInp.placeholder = 'Текст ссылки';
                        labelInp.value = link.label || '';
                        labelInp.addEventListener('input', function () { link.label = this.value; });
                        const urlInp = document.createElement('input');
                        urlInp.type = 'text';
                        urlInp.placeholder = 'URL (например /about или #contact)';
                        urlInp.value = link.url || '';
                        urlInp.addEventListener('input', function () { link.url = this.value; });
                        const rmBtn = document.createElement('button');
                        rmBtn.type = 'button';
                        rmBtn.className = 'btn-icon';
                        rmBtn.textContent = '✕';
                        rmBtn.addEventListener('click', function () {
                            col.links.splice(li, 1);
                            renderFooterColumns();
                        });
                        row.appendChild(labelInp);
                        row.appendChild(urlInp);
                        row.appendChild(rmBtn);
                        linksWrap.appendChild(row);
                    });

                    const addLinkBtn = document.createElement('button');
                    addLinkBtn.type = 'button';
                    addLinkBtn.className = 'btn btn-secondary btn-small';
                    addLinkBtn.style.marginTop = '6px';
                    addLinkBtn.textContent = '+ Ссылка';
                    addLinkBtn.addEventListener('click', function () {
                        col.links.push({ label: '', url: '' });
                        renderFooterColumns();
                    });

                    block.appendChild(linksWrap);
                    block.appendChild(addLinkBtn);
                    wrap.appendChild(block);
                });
            }

            function renderFooterSocials() {
                const wrap = $('footerSocialsEditor');
                if (!wrap) return;
                wrap.innerHTML = '';
                if (!state.footer.socials || state.footer.socials.length === 0) {
                    const hint = document.createElement('div');
                    hint.className = 'form-hint';
                    hint.textContent = 'Соцсетей пока нет.';
                    wrap.appendChild(hint);
                    return;
                }
                const SOCIAL_TYPES = [
                    { v: 'twitter', l: 'Twitter / X' },
                    { v: 'instagram', l: 'Instagram' },
                    { v: 'youtube', l: 'YouTube' },
                    { v: 'telegram', l: 'Telegram' },
                    { v: 'linkedin', l: 'LinkedIn' },
                    { v: 'github', l: 'GitHub' },
                    { v: 'facebook', l: 'Facebook' },
                    { v: 'tiktok', l: 'TikTok' },
                    { v: 'vk', l: 'ВКонтакте' },
                    { v: 'dribbble', l: 'Dribbble' }
                ];
                state.footer.socials.forEach(function (soc, idx) {
                    const row = document.createElement('div');
                    row.className = 'footer-social-row';
                    const sel = document.createElement('select');
                    SOCIAL_TYPES.forEach(function (st) {
                        const opt = document.createElement('option');
                        opt.value = st.v;
                        opt.textContent = st.l;
                        if (soc.type === st.v) opt.selected = true;
                        sel.appendChild(opt);
                    });
                    sel.addEventListener('change', function () { soc.type = this.value; });

                    const urlInp = document.createElement('input');
                    urlInp.type = 'text';
                    urlInp.placeholder = 'Ссылка (https://...)';
                    urlInp.value = soc.url || '';
                    urlInp.addEventListener('input', function () { soc.url = this.value; });

                    const rmBtn = document.createElement('button');
                    rmBtn.type = 'button';
                    rmBtn.className = 'btn-icon';
                    rmBtn.textContent = '✕';
                    rmBtn.addEventListener('click', function () {
                        state.footer.socials.splice(idx, 1);
                        renderFooterSocials();
                    });

                    row.appendChild(sel);
                    row.appendChild(urlInp);
                    row.appendChild(rmBtn);
                    wrap.appendChild(row);
                });
            }

            // ===== Анимации =====
            function renderAnimationPresets() {
                const grid = $('animGrid');
                if (!grid) return;
                grid.innerHTML = '';
                const descriptions = {
                    on: 'Стандартные плавные появления при скролле',
                    slow: 'Более длительные, медленные переходы',
                    subtle: 'Быстрые и едва заметные — для сдержанного дизайна',
                    off: 'Никаких анимаций — мгновенный показ'
                };
                Object.keys(ANIM_PRESETS).forEach(function (key) {
                    const preset = ANIM_PRESETS[key];
                    const card = document.createElement('button');
                    card.type = 'button';
                    card.className = 'choice-card' + (state.animation.preset === key ? ' selected' : '');
                    card.innerHTML = '<div class="choice-card-title">' + escapeForAttr(preset.label) + '</div>' +
                        '<div class="choice-card-desc">' + escapeForAttr(descriptions[key] || '') + '</div>';
                    card.addEventListener('click', function () {
                        state.animation.preset = key;
                        renderAnimationPresets();
                    });
                    grid.appendChild(card);
                });
            }

            // Маленький хелпер escape для атрибутов
            function escapeForAttr(s) {
                return String(s == null ? '' : s)
                    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
                    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
            }

            // ===== Курсор / Эффекты =====
            function renderEffectGrid(gridId, presetsMap, currentValue, onSelect) {
                const grid = $(gridId);
                if (!grid) return;
                grid.innerHTML = '';
                Object.keys(presetsMap).forEach(function (key) {
                    const preset = presetsMap[key];
                    const card = document.createElement('button');
                    card.type = 'button';
                    card.className = 'choice-card' + (currentValue === key ? ' selected' : '');
                    card.innerHTML = '<div class="choice-card-title">' + escapeForAttr(preset.label) + '</div>' +
                        '<div class="choice-card-desc">' + escapeForAttr(preset.description || '') + '</div>';
                    card.addEventListener('click', function () { onSelect(key); });
                    grid.appendChild(card);
                });
            }

            function renderCursorPresets() {
                renderEffectGrid('cursorGrid', CURSOR_PRESETS, state.effects.cursor, function (key) {
                    state.effects.cursor = key;
                    renderCursorPresets();
                    // Показываем поле для emoji, если выбран emoji-курсор
                    const emojiWrap = $('cursorEmojiWrap');
                    if (emojiWrap) emojiWrap.style.display = (key === 'emoji') ? 'block' : 'none';
                });
                const emojiWrap = $('cursorEmojiWrap');
                if (emojiWrap) emojiWrap.style.display = (state.effects.cursor === 'emoji') ? 'block' : 'none';
            }
            function renderScrollAnims() {
                renderEffectGrid('scrollAnimGrid', SCROLL_ANIMS, state.effects.scrollAnimation, function (key) {
                    state.effects.scrollAnimation = key;
                    renderScrollAnims();
                });
            }
            function renderHoverEffects() {
                renderEffectGrid('hoverGrid', HOVER_EFFECTS, state.effects.hover, function (key) {
                    state.effects.hover = key;
                    renderHoverEffects();
                });
            }
            function renderCardEffects() {
                renderEffectGrid('cardGrid', CARD_EFFECTS, state.effects.cards, function (key) {
                    state.effects.cards = key;
                    renderCardEffects();
                });
            }
            function renderBackgrounds() {
                renderEffectGrid('bgGrid', BG_PRESETS, state.siteBackground, function (key) {
                    state.siteBackground = key;
                    renderBackgrounds();
                });
            }

            function renderCookieStyles() {
                renderEffectGrid('cookieStyleGrid', COOKIE_STYLES, state.cookie.style, function (key) {
                    state.cookie.style = key;
                    renderCookieStyles();
                });
            }

            function renderIndustryTemplates() {
                const grid = $('industryGrid');
                if (!grid) return;
                grid.innerHTML = '';
                Object.keys(INDUSTRY).forEach(function (key) {
                    const tpl = INDUSTRY[key];
                    const card = document.createElement('button');
                    card.type = 'button';
                    card.className = 'industry-card' + (state._industryKey === key ? ' selected' : '');

                    const iconEl = document.createElement('div');
                    iconEl.className = 'industry-icon';
                    iconEl.textContent = tpl.icon || '📄';
                    card.appendChild(iconEl);

                    const labelEl = document.createElement('div');
                    labelEl.className = 'industry-label';
                    labelEl.textContent = tpl.label;
                    card.appendChild(labelEl);

                    const descEl = document.createElement('div');
                    descEl.className = 'industry-desc';
                    descEl.textContent = tpl.description || '';
                    card.appendChild(descEl);

                    if (Array.isArray(tpl.sections) && tpl.sections.length > 0) {
                        const countEl = document.createElement('div');
                        countEl.className = 'industry-sections-count';
                        countEl.textContent = tpl.sections.length + ' секций';
                        card.appendChild(countEl);
                    }

                    card.addEventListener('click', function () {
                        applyIndustryTemplate(key);
                    });
                    grid.appendChild(card);
                });
            }

            function applyIndustryTemplate(key) {
                const tpl = INDUSTRY[key];
                if (!tpl) return;

                // Подтверждение, если уже есть пользовательские секции
                if (state.sections.length > 0 && !confirm('Применить шаблон «' + tpl.label + '»? Текущие секции будут заменены.')) {
                    return;
                }

                // Применяем стиль/тему/шрифт, если указаны в шаблоне
                if (tpl.stylePreset && STYLES[tpl.stylePreset]) {
                    state.stylePreset = tpl.stylePreset;
                }
                if (tpl.fontPreset && FONTS[tpl.fontPreset]) {
                    state.fontPreset = tpl.fontPreset;
                }
                if (tpl.theme && THEMES[tpl.theme]) {
                    const t = THEMES[tpl.theme];
                    state.theme = tpl.theme;
                    state.colors.primary = t.primary;
                    state.colors.secondary = t.secondary;
                    state.colors.accent = t.accent;
                    state.colors.background = t.background;
                    state.colors.text = t.text;
                    // Обновляем color-picker'ы, если они уже отрендерены
                    if ($('colorPrimary')) {
                        $('colorPrimary').value = t.primary;
                        $('colorSecondary').value = t.secondary;
                        $('colorAccent').value = t.accent;
                        $('colorBackground').value = t.background;
                        $('colorText').value = t.text;
                    }
                }

                // Собираем секции из шаблона
                const newSections = [];
                (tpl.sections || []).forEach(function (s) {
                    sectionCounter += 1;
                    const meta = SECTION_META[s.type];
                    if (!meta) return; // незнакомый тип — пропускаем
                    const id = 'section-' + Date.now() + '-' + sectionCounter;
                    const section = {
                        id: id,
                        type: s.type,
                        title: meta.label,
                        content: {}
                    };
                    // Layout: либо из шаблона, либо дефолтный
                    if (LAYOUT_OPTIONS[s.type]) {
                        section.layout = s.layout || meta.defaultLayout || (LAYOUT_OPTIONS[s.type][0] && LAYOUT_OPTIONS[s.type][0].id);
                    }
                    // Контент: пользовательский поверх дефолтов репитера
                    if (meta.repeater) {
                        section.content[meta.repeater.key] = JSON.parse(JSON.stringify(meta.repeater.defaults));
                    }
                    if (s.content && typeof s.content === 'object') {
                        Object.keys(s.content).forEach(function (k) {
                            section.content[k] = s.content[k];
                        });
                    }
                    newSections.push(section);
                });

                state.sections = newSections;
                state._industryKey = key;

                // Перерисовываем зависимые UI-блоки
                renderIndustryTemplates();
                renderSections();
                if ($('styleGrid')) renderStyles();
                if ($('themesGrid')) renderThemes();
                if ($('fontsGrid')) renderFonts();
                showError('sectionsError', '');
            }

            function renderComplexityLevels() {
                const grid = $('complexityGrid');
                if (!grid) return;
                grid.innerHTML = '';
                Object.keys(COMPLEXITY_LEVELS).forEach(function (key) {
                    const lvl = COMPLEXITY_LEVELS[key];
                    const card = document.createElement('button');
                    card.type = 'button';
                    card.className = 'industry-card' + (state._complexityKey === key ? ' selected' : '');

                    const iconEl = document.createElement('div');
                    iconEl.className = 'industry-icon';
                    iconEl.textContent = lvl.icon || '🎚';
                    card.appendChild(iconEl);

                    const labelEl = document.createElement('div');
                    labelEl.className = 'industry-label';
                    labelEl.textContent = lvl.label;
                    card.appendChild(labelEl);

                    const descEl = document.createElement('div');
                    descEl.className = 'industry-desc';
                    descEl.textContent = lvl.description || '';
                    card.appendChild(descEl);

                    if (Array.isArray(lvl.sections) && lvl.sections.length > 0) {
                        const countEl = document.createElement('div');
                        countEl.className = 'industry-sections-count';
                        countEl.textContent = lvl.sections.length + ' секций';
                        card.appendChild(countEl);
                    }

                    card.addEventListener('click', function () {
                        applyComplexityLevel(key);
                    });
                    grid.appendChild(card);
                });
            }

            function applyComplexityLevel(key) {
                const lvl = COMPLEXITY_LEVELS[key];
                if (!lvl) return;

                state._complexityKey = key;

                // Стиль
                if (lvl.stylePreset && STYLES[lvl.stylePreset]) {
                    state.stylePreset = lvl.stylePreset;
                }
                // Шрифт
                if (lvl.fontPreset && FONTS[lvl.fontPreset]) {
                    state.fontPreset = lvl.fontPreset;
                    ensureFontLoaded(FONTS[lvl.fontPreset]);
                }
                // Анимации
                if (lvl.animation && ANIM_PRESETS[lvl.animation]) {
                    state.animation.preset = lvl.animation;
                }
                // Эффекты
                if (lvl.effects && typeof lvl.effects === 'object') {
                    Object.keys(lvl.effects).forEach(function (k) {
                        state.effects[k] = lvl.effects[k];
                    });
                }
                // Фон сайта
                if (lvl.siteBackground && BG_PRESETS[lvl.siteBackground]) {
                    state.siteBackground = lvl.siteBackground;
                }
                // Футер
                if (lvl.footerLayout && FOOTER_LAYOUTS[lvl.footerLayout]) {
                    state.footer.layout = lvl.footerLayout;
                }
                // Тёмная тема
                if (typeof lvl.darkModeToggle === 'boolean') {
                    state.darkModeToggle = lvl.darkModeToggle;
                    if ($('darkModeToggle')) $('darkModeToggle').checked = lvl.darkModeToggle;
                }

                // Секции добавляем только если список пуст — не затираем уже собранный контент
                if (state.sections.length === 0 && Array.isArray(lvl.sections)) {
                    const newSections = [];
                    lvl.sections.forEach(function (s) {
                        const meta = SECTION_META[s.type];
                        if (!meta) return;
                        sectionCounter += 1;
                        const id = 'section-' + Date.now() + '-' + sectionCounter;
                        const section = { id: id, type: s.type, title: meta.label, content: {} };
                        if (LAYOUT_OPTIONS[s.type]) {
                            section.layout = s.layout || meta.defaultLayout || (LAYOUT_OPTIONS[s.type][0] && LAYOUT_OPTIONS[s.type][0].id);
                        }
                        if (meta.repeater) {
                            section.content[meta.repeater.key] = JSON.parse(JSON.stringify(meta.repeater.defaults));
                        }
                        newSections.push(section);
                    });
                    state.sections = newSections;
                }

                // Перерисовываем зависимые UI-блоки
                renderComplexityLevels();
                renderSections();
                if ($('styleGrid')) renderStyles();
                if ($('fontsGrid')) renderFonts();
                if ($('animGrid')) renderAnimationPresets();
                if ($('cursorGrid')) renderCursorPresets();
                if ($('hoverGrid')) renderHoverEffects();
                if ($('cardGrid')) renderCardEffects();
                if ($('scrollAnimGrid')) renderScrollAnims();
                if ($('bgGrid')) renderBackgrounds();
                if ($('footerLayoutGrid')) renderFooterLayouts();
                if ($('parallaxToggle')) $('parallaxToggle').checked = state.effects.parallax;
                showError('sectionsError', '');
            }

            function addSection() {
                const type = $('sectionType').value;
                const meta = SECTION_META[type];
                if (!meta) return;
                sectionCounter += 1;
                const id = 'section-' + Date.now() + '-' + sectionCounter;
                const section = { id: id, type: type, title: meta.label, content: {} };
                // Если у секции есть варианты layout — устанавливаем дефолтный
                if (LAYOUT_OPTIONS[type] && meta.defaultLayout) {
                    section.layout = meta.defaultLayout;
                }
                // Заполняем дефолты репитера, если есть
                if (meta.repeater) {
                    section.content[meta.repeater.key] = JSON.parse(JSON.stringify(meta.repeater.defaults));
                }
                state.sections.push(section);
                showError('sectionsError', '');
                renderSections();
            }

            function removeSection(index) {
                if (index < 0 || index >= state.sections.length) return;
                state.sections.splice(index, 1);
                renderSections();
            }

            function moveSection(index, direction) {
                const newIndex = index + direction;
                if (newIndex < 0 || newIndex >= state.sections.length) return;
                const tmp = state.sections[index];
                state.sections[index] = state.sections[newIndex];
                state.sections[newIndex] = tmp;
                renderSections();
            }

            function renderSections() {
                const list = $('sectionsList');
                list.innerHTML = '';
                if (state.sections.length === 0) {
                    const empty = document.createElement('div');
                    empty.className = 'empty-state';
                    empty.textContent = 'Пока нет секций. Выберите тип выше и нажмите «+ Добавить».';
                    list.appendChild(empty);
                    return;
                }
                state.sections.forEach(function (section, index) {
                    const meta = SECTION_META[section.type] || { icon: '📦', label: section.type };
                    const wrap = document.createElement('div');
                    wrap.className = 'section-builder' + (section._expanded ? ' expanded' : '');

                    // Header
                    const header = document.createElement('div');
                    header.className = 'section-header';

                    const titleWrap = document.createElement('div');
                    titleWrap.className = 'section-title-wrap';
                    const expandIcon = document.createElement('span');
                    expandIcon.className = 'expand-icon';
                    expandIcon.textContent = '▶';
                    const icon = document.createElement('span');
                    icon.className = 'section-icon';
                    icon.textContent = meta.icon;
                    const title = document.createElement('span');
                    title.className = 'section-title-text';
                    title.textContent = (index + 1) + '. ' + meta.label;
                    titleWrap.appendChild(expandIcon);
                    titleWrap.appendChild(icon);
                    titleWrap.appendChild(title);

                    const controls = document.createElement('div');
                    controls.className = 'section-controls';

                    const upBtn = document.createElement('button');
                    upBtn.type = 'button';
                    upBtn.className = 'btn btn-secondary btn-small';
                    upBtn.textContent = '↑';
                    upBtn.disabled = index === 0;
                    upBtn.addEventListener('click', function (e) { e.stopPropagation(); moveSection(index, -1); });

                    const downBtn = document.createElement('button');
                    downBtn.type = 'button';
                    downBtn.className = 'btn btn-secondary btn-small';
                    downBtn.textContent = '↓';
                    downBtn.disabled = index === state.sections.length - 1;
                    downBtn.addEventListener('click', function (e) { e.stopPropagation(); moveSection(index, 1); });

                    const removeBtn = document.createElement('button');
                    removeBtn.type = 'button';
                    removeBtn.className = 'btn btn-danger btn-small';
                    removeBtn.textContent = '✕';
                    removeBtn.title = 'Удалить';
                    removeBtn.addEventListener('click', function (e) { e.stopPropagation(); removeSection(index); });

                    controls.appendChild(upBtn);
                    controls.appendChild(downBtn);
                    controls.appendChild(removeBtn);

                    header.appendChild(titleWrap);
                    header.appendChild(controls);
                    header.addEventListener('click', function () {
                        section._expanded = !section._expanded;
                        renderSections();
                    });

                    wrap.appendChild(header);

                    // Body — редактор полей
                    const body = document.createElement('div');
                    body.className = 'section-edit-body';
                    renderSectionEditor(body, section, meta);
                    wrap.appendChild(body);

                    list.appendChild(wrap);
                });
            }

            function renderSectionEditor(container, section, meta) {
                container.innerHTML = '';

                // Выбор layout (макета), если доступен для этого типа
                if (LAYOUT_OPTIONS[section.type]) {
                    const layoutWrapper = document.createElement('div');
                    layoutWrapper.className = 'form-group layout-selector';
                    const layoutLabel = document.createElement('label');
                    layoutLabel.textContent = '🎨 Макет (раскладка)';
                    layoutLabel.style.fontWeight = '600';
                    layoutWrapper.appendChild(layoutLabel);

                    const layoutChoices = document.createElement('div');
                    layoutChoices.className = 'layout-choices';
                    LAYOUT_OPTIONS[section.type].forEach(function (opt) {
                        const chip = document.createElement('button');
                        chip.type = 'button';
                        chip.className = 'layout-chip' + ((section.layout || meta.defaultLayout) === opt.id ? ' selected' : '');
                        chip.textContent = opt.label;
                        chip.addEventListener('click', function () {
                            section.layout = opt.id;
                            renderSections();
                        });
                        layoutChoices.appendChild(chip);
                    });
                    layoutWrapper.appendChild(layoutChoices);
                    container.appendChild(layoutWrapper);
                }

                // Фон для секции (доступен для всех типов, кроме banner)
                if (section.type !== 'banner' && section.type !== 'cta') {
                    const bgWrap = document.createElement('div');
                    bgWrap.className = 'form-group layout-selector';
                    const bgLabel = document.createElement('label');
                    bgLabel.textContent = '🌌 Фон секции';
                    bgLabel.style.fontWeight = '600';
                    bgWrap.appendChild(bgLabel);

                    const bgChoices = document.createElement('div');
                    bgChoices.className = 'layout-choices';
                    Object.keys(BG_PRESETS).forEach(function (key) {
                        // Анимированные фоны для отдельных секций — это перебор, исключаем
                        if (BG_PRESETS[key].animated) return;
                        const chip = document.createElement('button');
                        chip.type = 'button';
                        const currentBg = section.background || 'none';
                        chip.className = 'layout-chip' + (currentBg === key ? ' selected' : '');
                        chip.textContent = BG_PRESETS[key].label;
                        chip.addEventListener('click', function () {
                            section.background = key;
                            renderSections();
                        });
                        bgChoices.appendChild(chip);
                    });
                    bgWrap.appendChild(bgChoices);
                    container.appendChild(bgWrap);
                }

                // Пресеты для секции формы
                if (section.type === 'form') {
                    const presetsWrap = document.createElement('div');
                    presetsWrap.className = 'form-group layout-selector';
                    const presetsLabel = document.createElement('label');
                    presetsLabel.textContent = '⚡ Пресет формы';
                    presetsLabel.style.fontWeight = '600';
                    presetsWrap.appendChild(presetsLabel);

                    const presetsHint = document.createElement('small');
                    presetsHint.className = 'form-hint';
                    presetsHint.textContent = 'Применит готовый набор полей и подпись. Текущие поля будут заменены.';
                    presetsWrap.appendChild(presetsHint);

                    const presetsRow = document.createElement('div');
                    presetsRow.className = 'layout-choices';
                    Object.keys(FORM_PRESETS).forEach(function (key) {
                        const preset = FORM_PRESETS[key];
                        const chip = document.createElement('button');
                        chip.type = 'button';
                        chip.className = 'layout-chip';
                        chip.textContent = preset.label;
                        chip.addEventListener('click', function () {
                            if (section.content.fields && section.content.fields.length > 0 &&
                                !confirm('Применить пресет «' + preset.label + '»? Текущие поля будут заменены.')) {
                                return;
                            }
                            section.content.title = preset.title;
                            section.content.subtitle = preset.subtitle;
                            section.content.buttonText = preset.buttonText;
                            // Глубокая копия полей пресета
                            section.content.fields = JSON.parse(JSON.stringify(preset.fields));
                            renderSections();
                        });
                        presetsRow.appendChild(chip);
                    });
                    presetsWrap.appendChild(presetsRow);
                    container.appendChild(presetsWrap);
                }

                // Простые поля
                (meta.fields || []).forEach(function (fieldName) {
                    const wrapper = document.createElement('div');
                    wrapper.className = 'form-group';
                    const label = document.createElement('label');
                    label.textContent = FIELD_LABELS[fieldName] || fieldName;
                    wrapper.appendChild(label);
                    const isLong = fieldName === 'content' || fieldName === 'subtitle' || fieldName === 'description';
                    const input = isLong ? document.createElement('textarea') : document.createElement('input');
                    if (!isLong) input.type = fieldName === 'targetDate' ? 'datetime-local' : (fieldName === 'videoUrl' || fieldName.startsWith('http') || ['twitter','instagram','youtube','telegram','linkedin','github'].indexOf(fieldName) >= 0) ? 'url' : (fieldName === 'recipientEmail' ? 'email' : 'text');
                    if (isLong) input.rows = 3;
                    if (fieldName === 'recipientEmail') input.placeholder = 'you@example.com';
                    input.value = section.content[fieldName] || '';
                    input.addEventListener('input', function () {
                        section.content[fieldName] = input.value;
                    });
                    wrapper.appendChild(input);
                    container.appendChild(wrapper);
                });

                // Repeater
                if (meta.repeater) {
                    // Кнопка "Готовый контент", если для этого типа есть пресеты
                    if (CONTENT_BLOCKS[section.type] && CONTENT_BLOCKS[section.type].length > 0) {
                        const cbWrap = document.createElement('div');
                        cbWrap.className = 'content-blocks-wrap';

                        const cbLabel = document.createElement('div');
                        cbLabel.className = 'content-blocks-label';
                        cbLabel.textContent = '📚 Готовый контент:';
                        cbWrap.appendChild(cbLabel);

                        const cbChoices = document.createElement('div');
                        cbChoices.className = 'content-blocks-choices';
                        CONTENT_BLOCKS[section.type].forEach(function (preset) {
                            const chip = document.createElement('button');
                            chip.type = 'button';
                            chip.className = 'content-block-chip';
                            chip.textContent = preset.label;
                            chip.title = 'Заменить элементы готовым набором «' + preset.label + '»';
                            chip.addEventListener('click', function () {
                                const current = section.content[meta.repeater.key] || [];
                                if (current.length > 0 &&
                                    !confirm('Заменить текущие элементы готовым контентом «' + preset.label + '»?')) {
                                    return;
                                }
                                section.content[meta.repeater.key] = JSON.parse(JSON.stringify(preset.items));
                                renderSections();
                            });
                            cbChoices.appendChild(chip);
                        });
                        cbWrap.appendChild(cbChoices);
                        container.appendChild(cbWrap);
                    }

                    const repeaterTitle = document.createElement('label');
                    repeaterTitle.textContent = 'Элементы';
                    repeaterTitle.style.marginTop = '10px';
                    container.appendChild(repeaterTitle);

                    const items = section.content[meta.repeater.key] || [];

                    items.forEach(function (item, idx) {
                        const r = document.createElement('div');
                        r.className = 'repeater';

                        const rHead = document.createElement('div');
                        rHead.className = 'repeater-header';
                        rHead.innerHTML = '<span>Элемент ' + (idx + 1) + '</span>';
                        const rmBtn = document.createElement('button');
                        rmBtn.type = 'button';
                        rmBtn.className = 'btn btn-danger btn-small';
                        rmBtn.textContent = 'Удалить';
                        rmBtn.addEventListener('click', function () {
                            items.splice(idx, 1);
                            renderSections();
                        });
                        rHead.appendChild(rmBtn);
                        r.appendChild(rHead);

                        meta.repeater.fields.forEach(function (fName) {
                            // Если у формы установили тип, не показывающий options — скрываем поле options
                            const itemType = item.type || 'text';
                            if (fName === 'options' && !['select','radio','checkboxes'].includes(itemType)) return;
                            if (fName === 'pattern' && ['textarea','checkbox','checkboxes','radio','select','file','rating','range','date','time'].includes(itemType)) return;
                            if (fName === 'errorMessage' && !item.required && !item.pattern) return;
                            if (fName === 'accept' && itemType !== 'file') return;

                            const fw = document.createElement('div');
                            fw.style.marginBottom = '6px';
                            const fl = document.createElement('label');
                            fl.textContent = FIELD_LABELS[fName] || fName;
                            fl.style.fontSize = '12px';
                            fw.appendChild(fl);

                            let fi;
                            if (fName === 'required' || fName === 'featured') {
                                fi = document.createElement('input');
                                fi.type = 'checkbox';
                                fi.checked = !!item[fName];
                                fi.addEventListener('change', function () { item[fName] = fi.checked; renderSections(); });
                            } else if (fName === 'type') {
                                fi = document.createElement('select');
                                const allTypes = [
                                    ['text', 'Текст'], ['email', 'Email'], ['tel', 'Телефон'],
                                    ['url', 'URL'], ['number', 'Число'], ['textarea', 'Многострочное'],
                                    ['select', 'Выпадающий список'], ['radio', 'Радиокнопки'],
                                    ['checkboxes', 'Чекбоксы (несколько)'], ['checkbox', 'Чекбокс (одиночный, согласие)'],
                                    ['date', 'Дата'], ['time', 'Время'],
                                    ['range', 'Слайдер'], ['rating', 'Рейтинг (звёзды)'],
                                    ['file', 'Файл']
                                ];
                                allTypes.forEach(function (t) {
                                    const opt = document.createElement('option');
                                    opt.value = t[0]; opt.textContent = t[0] + ' — ' + t[1];
                                    if ((item[fName] || 'text') === t[0]) opt.selected = true;
                                    fi.appendChild(opt);
                                });
                                fi.addEventListener('change', function () { item[fName] = fi.value; renderSections(); });
                            } else if (fName === 'answer' || fName === 'description' || fName === 'excerpt' || fName === 'bio' || fName === 'features' || fName === 'text' || fName === 'options') {
                                fi = document.createElement('textarea');
                                fi.rows = 2;
                                fi.className = 'small-input';
                                fi.value = item[fName] || '';
                                if (fName === 'options') fi.placeholder = 'По одному варианту в строке';
                                fi.addEventListener('input', function () { item[fName] = fi.value; });
                            } else {
                                fi = document.createElement('input');
                                fi.type = (fName === 'min' || fName === 'max' || fName === 'step') ? 'number' : 'text';
                                fi.className = 'small-input';
                                fi.value = item[fName] || '';
                                fi.addEventListener('input', function () { item[fName] = fi.value; });
                            }
                            fw.appendChild(fi);
                            r.appendChild(fw);
                        });

                        container.appendChild(r);
                    });

                    const addBtn = document.createElement('button');
                    addBtn.type = 'button';
                    addBtn.className = 'btn btn-secondary btn-small add-item-btn';
                    addBtn.textContent = '+ Добавить элемент';
                    addBtn.addEventListener('click', function () {
                        const blank = {};
                        meta.repeater.fields.forEach(function (f) { blank[f] = ''; });
                        items.push(blank);
                        section.content[meta.repeater.key] = items;
                        renderSections();
                    });
                    container.appendChild(addBtn);
                }
            }

            // ===== Навигация =====
            function goToStep(step) {
                if (step < 1 || step > 7) return;
                $('step' + currentStep).classList.remove('active');
                $('step' + step).classList.add('active');
                for (let i = 1; i <= 7; i++) {
                    $('progress-' + i).classList.toggle('completed', i <= step);
                }
                currentStep = step;
            }

            function nextStep(step) {
                if (currentStep === 1) {
                    const name = $('siteName').value.trim();
                    if (!name) {
                        showError('siteNameError', 'Пожалуйста, введите название сайта');
                        $('siteName').focus();
                        return;
                    }
                    state.siteName = name;
                    state.darkModeToggle = $('darkModeToggle').checked;
                    showError('siteNameError', '');
                }
                if (currentStep === 5) {
                    if (state.sections.length === 0) {
                        showError('sectionsError', 'Добавьте хотя бы одну секцию');
                        return;
                    }
                    showError('sectionsError', '');
                }
                goToStep(step);
            }

            function generateSite() {
                if (isGenerating) return;
                state.siteName = $('siteName').value.trim();
                state.darkModeToggle = $('darkModeToggle').checked;
                state.colors.primary = $('colorPrimary').value;
                state.colors.secondary = $('colorSecondary').value;
                state.colors.accent = $('colorAccent').value;
                state.colors.background = $('colorBackground').value;
                state.colors.text = $('colorText').value;

                // Подбираем актуальные значения футера из UI
                if ($('footerAbout')) state.footer.about = $('footerAbout').value.trim();
                if ($('footerCopyright')) state.footer.copyright = $('footerCopyright').value.trim();

                if (!state.siteName) {
                    showError('siteNameError', 'Введите название сайта');
                    goToStep(1);
                    return;
                }
                if (state.sections.length === 0) {
                    showError('sectionsError', 'Добавьте хотя бы одну секцию');
                    goToStep(5);
                    return;
                }

                isGenerating = true;
                const btn = $('generateBtn');
                btn.disabled = true;
                btn.textContent = '⏳ Создание...';

                // Чистим служебные поля перед отправкой
                const sections = state.sections.map(function (s) {
                    const copy = JSON.parse(JSON.stringify(s));
                    delete copy._expanded;
                    return copy;
                });

                vscode.postMessage({
                    command: 'generateSite',
                    data: {
                        siteName: state.siteName,
                        stylePreset: state.stylePreset,
                        theme: state.theme,
                        fontPreset: state.fontPreset,
                        darkModeToggle: state.darkModeToggle,
                        sections: sections,
                        colors: state.colors,
                        footer: JSON.parse(JSON.stringify(state.footer)),
                        animation: JSON.parse(JSON.stringify(state.animation)),
                        effects: JSON.parse(JSON.stringify(state.effects)),
                        siteBackground: state.siteBackground,
                        seo: JSON.parse(JSON.stringify(state.seo)),
                        cookie: JSON.parse(JSON.stringify(state.cookie)),
                        integrations: JSON.parse(JSON.stringify(state.integrations))
                    }
                });
            }

            // ===== Слушатели =====
            document.querySelectorAll('[data-action="next"]').forEach(function (btn) {
                btn.addEventListener('click', function () { nextStep(parseInt(this.dataset.step, 10)); });
            });
            document.querySelectorAll('[data-action="prev"]').forEach(function (btn) {
                btn.addEventListener('click', function () { goToStep(parseInt(this.dataset.step, 10)); });
            });
            $('addSectionBtn').addEventListener('click', addSection);
            $('generateBtn').addEventListener('click', generateSite);
            $('siteName').addEventListener('input', function () {
                if (this.value.trim()) showError('siteNameError', '');
            });

            window.addEventListener('message', function (event) {
                const msg = event.data;
                if (!msg) return;
                if (msg.command === 'generationFailed') {
                    isGenerating = false;
                    const btn = $('generateBtn');
                    btn.disabled = false;
                    btn.textContent = '✨ Создать сайт';
                }
            });

            // Старт
            renderStyles();
            renderThemes();
            renderFonts();
            renderIndustryTemplates();
            renderComplexityLevels();
            renderSections();
            renderFooterLayouts();
            renderAnimationPresets();
            renderCursorPresets();
            renderScrollAnims();
            renderHoverEffects();
            renderCardEffects();
            renderBackgrounds();

            // Слушатели step 7
            const addColBtn = $('addFooterColumnBtn');
            if (addColBtn) addColBtn.addEventListener('click', function () {
                if (!state.footer.columns) state.footer.columns = [];
                state.footer.columns.push({ title: 'Новая колонка', links: [] });
                renderFooterColumns();
            });
            const addSocBtn = $('addFooterSocialBtn');
            if (addSocBtn) addSocBtn.addEventListener('click', function () {
                if (!state.footer.socials) state.footer.socials = [];
                state.footer.socials.push({ type: 'twitter', url: '' });
                renderFooterSocials();
            });
            const cursorEmojiInput = $('cursorEmoji');
            if (cursorEmojiInput) {
                cursorEmojiInput.value = state.effects.cursorEmoji || '✨';
                cursorEmojiInput.addEventListener('input', function () {
                    state.effects.cursorEmoji = this.value || '✨';
                });
            }
            const parallaxToggle = $('parallaxToggle');
            if (parallaxToggle) {
                parallaxToggle.checked = state.effects.parallax !== false;
                parallaxToggle.addEventListener('change', function () {
                    state.effects.parallax = this.checked;
                });
            }
            const scrollProgressToggle = $('scrollProgressToggle');
            if (scrollProgressToggle) {
                scrollProgressToggle.checked = state.effects.scrollProgress === true;
                scrollProgressToggle.addEventListener('change', function () {
                    state.effects.scrollProgress = this.checked;
                });
            }

            // ===== SEO bindings =====
            renderCookieStyles();

            function bindText(inputId, getter, setter) {
                const el = $(inputId);
                if (!el) return;
                el.value = getter() || '';
                el.addEventListener('input', function () { setter(this.value); scheduleAutosave(); });
            }
            bindText('seoDescription',  function () { return state.seo.description; }, function (v) { state.seo.description = v; updateSeoCount(); });
            bindText('seoKeywords',     function () { return state.seo.keywords; },    function (v) { state.seo.keywords = v; });
            bindText('seoOgImage',      function () { return state.seo.ogImage; },     function (v) { state.seo.ogImage = v; });
            bindText('seoAuthor',       function () { return state.seo.author; },      function (v) { state.seo.author = v; });
            bindText('seoCanonicalUrl', function () { return state.seo.canonicalUrl; },function (v) { state.seo.canonicalUrl = v; });
            bindText('seoFavicon',      function () { return state.seo.favicon; },     function (v) { state.seo.favicon = v; });

            const seoLang = $('seoLang');
            if (seoLang) {
                seoLang.value = state.seo.lang || 'ru';
                seoLang.addEventListener('change', function () { state.seo.lang = this.value; scheduleAutosave(); });
            }
            const seoRobots = $('seoRobots');
            if (seoRobots) {
                seoRobots.value = state.seo.robots || 'index, follow';
                seoRobots.addEventListener('change', function () { state.seo.robots = this.value; scheduleAutosave(); });
            }

            function updateSeoCount() {
                const counter = $('seoDescriptionCount');
                if (!counter) return;
                const len = (state.seo.description || '').length;
                let hint = len + ' / рекомендуется 120–160';
                if (len > 0 && len < 50) hint += ' ⚠️ слишком коротко';
                else if (len > 200) hint += ' ⚠️ слишком длинно';
                else if (len >= 120 && len <= 160) hint += ' ✓';
                counter.textContent = hint;
            }
            updateSeoCount();

            // ===== Cookie bindings =====
            const cookieEnabled = $('cookieEnabled');
            const cookieOptions = $('cookieOptions');
            if (cookieEnabled) {
                cookieEnabled.checked = !!state.cookie.enabled;
                if (cookieOptions) cookieOptions.style.display = cookieEnabled.checked ? 'block' : 'none';
                cookieEnabled.addEventListener('change', function () {
                    state.cookie.enabled = this.checked;
                    if (cookieOptions) cookieOptions.style.display = this.checked ? 'block' : 'none';
                    scheduleAutosave();
                });
            }
            bindText('cookieMessage',     function () { return state.cookie.message; },     function (v) { state.cookie.message = v; });
            bindText('cookieAcceptText',  function () { return state.cookie.acceptText; },  function (v) { state.cookie.acceptText = v; });
            bindText('cookieDeclineText', function () { return state.cookie.declineText; }, function (v) { state.cookie.declineText = v; });
            bindText('cookiePrivacyUrl',  function () { return state.cookie.privacyUrl; },  function (v) { state.cookie.privacyUrl = v; });

            // ===== Integrations bindings =====
            bindText('gaTrackingId',    function () { return state.integrations.analytics.gaId; },           function (v) { state.integrations.analytics.gaId = v; });
            bindText('yandexMetrikaId', function () { return state.integrations.analytics.yandexMetrikaId; }, function (v) { state.integrations.analytics.yandexMetrikaId = v.replace(/[^\d]/g, ''); });

            const contactButtonEnabled = $('contactButtonEnabled');
            const contactButtonOptions = $('contactButtonOptions');
            if (contactButtonEnabled) {
                contactButtonEnabled.checked = !!state.integrations.contactButton.enabled;
                if (contactButtonOptions) contactButtonOptions.style.display = contactButtonEnabled.checked ? 'block' : 'none';
                contactButtonEnabled.addEventListener('change', function () {
                    state.integrations.contactButton.enabled = this.checked;
                    if (contactButtonOptions) contactButtonOptions.style.display = this.checked ? 'block' : 'none';
                    scheduleAutosave();
                });
            }
            function updateContactValueLabel() {
                const label = $('contactButtonValueLabel');
                const valueInput = $('contactButtonValue');
                if (!label || !valueInput) return;
                if (state.integrations.contactButton.type === 'telegram') {
                    label.textContent = 'Имя пользователя в Telegram (без @)';
                    valueInput.placeholder = 'mycompany';
                } else {
                    label.textContent = 'Номер телефона (с кодом страны, без пробелов)';
                    valueInput.placeholder = '+79991234567';
                }
            }
            const contactButtonType = $('contactButtonType');
            if (contactButtonType) {
                contactButtonType.value = state.integrations.contactButton.type || 'whatsapp';
                contactButtonType.addEventListener('change', function () {
                    state.integrations.contactButton.type = this.value;
                    updateContactValueLabel();
                    scheduleAutosave();
                });
            }
            const contactButtonPosition = $('contactButtonPosition');
            if (contactButtonPosition) {
                contactButtonPosition.value = state.integrations.contactButton.position || 'bottom-right';
                contactButtonPosition.addEventListener('change', function () { state.integrations.contactButton.position = this.value; scheduleAutosave(); });
            }
            bindText('contactButtonValue',   function () { return state.integrations.contactButton.value; },   function (v) { state.integrations.contactButton.value = v; });
            bindText('contactButtonMessage', function () { return state.integrations.contactButton.message; }, function (v) { state.integrations.contactButton.message = v; });
            updateContactValueLabel();

            // ===== Autosave =====
            let autosaveTimer = null;
            function scheduleAutosave() {
                if (autosaveTimer) clearTimeout(autosaveTimer);
                autosaveTimer = setTimeout(function () {
                    syncStateFromInputs();
                    vscode.postMessage({ command: 'saveProgress', data: getStateSnapshot() });
                }, 1500);
            }

            // Подвязываем автосохранение к существующим инпутам
            const siteNameInput = $('siteName');
            if (siteNameInput) siteNameInput.addEventListener('input', scheduleAutosave);

            // ===== Project actions =====
            function getStateSnapshot() {
                syncStateFromInputs();
                const sections = state.sections.map(function (s) {
                    const copy = JSON.parse(JSON.stringify(s));
                    delete copy._expanded;
                    return copy;
                });
                return {
                    siteName: state.siteName,
                    stylePreset: state.stylePreset,
                    theme: state.theme,
                    fontPreset: state.fontPreset,
                    darkModeToggle: state.darkModeToggle,
                    sections: sections,
                    colors: JSON.parse(JSON.stringify(state.colors)),
                    footer: JSON.parse(JSON.stringify(state.footer)),
                    animation: JSON.parse(JSON.stringify(state.animation)),
                    effects: JSON.parse(JSON.stringify(state.effects)),
                    siteBackground: state.siteBackground,
                    seo: JSON.parse(JSON.stringify(state.seo)),
                    cookie: JSON.parse(JSON.stringify(state.cookie)),
                    integrations: JSON.parse(JSON.stringify(state.integrations))
                };
            }

            function syncStateFromInputs() {
                if ($('siteName')) state.siteName = $('siteName').value.trim();
                if ($('darkModeToggle')) state.darkModeToggle = $('darkModeToggle').checked;
                ['colorPrimary','colorSecondary','colorAccent','colorBackground','colorText'].forEach(function (id) {
                    const el = $(id);
                    if (el) {
                        const key = id.replace('color','').toLowerCase();
                        state.colors[key] = el.value;
                    }
                });
                if ($('footerAbout')) state.footer.about = $('footerAbout').value.trim();
                if ($('footerCopyright')) state.footer.copyright = $('footerCopyright').value.trim();
            }

            function applyStateFromImport(imported) {
                if (!imported || typeof imported !== 'object') return;
                // Глубокое слияние: безопасно для старых форматов
                ['siteName','stylePreset','theme','fontPreset','darkModeToggle','siteBackground'].forEach(function (k) {
                    if (k in imported) state[k] = imported[k];
                });
                if (imported.colors) Object.assign(state.colors, imported.colors);
                if (Array.isArray(imported.sections)) state.sections = imported.sections;
                if (imported.footer) Object.assign(state.footer, imported.footer);
                if (imported.animation) Object.assign(state.animation, imported.animation);
                if (imported.effects) Object.assign(state.effects, imported.effects);
                if (imported.seo) Object.assign(state.seo, imported.seo);
                if (imported.cookie) Object.assign(state.cookie, imported.cookie);
                if (imported.integrations) {
                    if (imported.integrations.analytics) Object.assign(state.integrations.analytics, imported.integrations.analytics);
                    if (imported.integrations.contactButton) Object.assign(state.integrations.contactButton, imported.integrations.contactButton);
                }

                // Перерисовываем всё
                if ($('siteName')) $('siteName').value = state.siteName || '';
                if ($('darkModeToggle')) $('darkModeToggle').checked = state.darkModeToggle !== false;
                ['colorPrimary','colorSecondary','colorAccent','colorBackground','colorText'].forEach(function (id) {
                    const el = $(id);
                    if (el) {
                        const key = id.replace('color','').toLowerCase();
                        if (state.colors[key]) el.value = state.colors[key];
                    }
                });
                ['seoDescription','seoKeywords','seoOgImage','seoAuthor','seoCanonicalUrl','seoFavicon'].forEach(function (id) {
                    const el = $(id);
                    if (el) {
                        const key = id.replace('seo','').charAt(0).toLowerCase() + id.replace('seo','').slice(1);
                        if (state.seo[key] !== undefined) el.value = state.seo[key] || '';
                    }
                });
                if ($('seoLang')) $('seoLang').value = state.seo.lang || 'ru';
                if ($('seoRobots')) $('seoRobots').value = state.seo.robots || 'index, follow';
                if ($('cookieEnabled')) {
                    $('cookieEnabled').checked = !!state.cookie.enabled;
                    if ($('cookieOptions')) $('cookieOptions').style.display = state.cookie.enabled ? 'block' : 'none';
                }
                ['cookieMessage','cookieAcceptText','cookieDeclineText','cookiePrivacyUrl'].forEach(function (id) {
                    const el = $(id);
                    if (el) {
                        const key = id.replace('cookie','').charAt(0).toLowerCase() + id.replace('cookie','').slice(1);
                        if (state.cookie[key] !== undefined) el.value = state.cookie[key] || '';
                    }
                });
                if ($('cursorEmoji')) $('cursorEmoji').value = state.effects.cursorEmoji || '✨';
                if ($('parallaxToggle')) $('parallaxToggle').checked = state.effects.parallax !== false;
                if ($('scrollProgressToggle')) $('scrollProgressToggle').checked = state.effects.scrollProgress === true;
                if ($('gaTrackingId')) $('gaTrackingId').value = state.integrations.analytics.gaId || '';
                if ($('yandexMetrikaId')) $('yandexMetrikaId').value = state.integrations.analytics.yandexMetrikaId || '';
                if ($('contactButtonEnabled')) {
                    $('contactButtonEnabled').checked = !!state.integrations.contactButton.enabled;
                    if ($('contactButtonOptions')) $('contactButtonOptions').style.display = state.integrations.contactButton.enabled ? 'block' : 'none';
                }
                if ($('contactButtonType')) $('contactButtonType').value = state.integrations.contactButton.type || 'whatsapp';
                if ($('contactButtonPosition')) $('contactButtonPosition').value = state.integrations.contactButton.position || 'bottom-right';
                if ($('contactButtonValue')) $('contactButtonValue').value = state.integrations.contactButton.value || '';
                if ($('contactButtonMessage')) $('contactButtonMessage').value = state.integrations.contactButton.message || '';
                if ($('footerAbout')) $('footerAbout').value = state.footer.about || '';
                if ($('footerCopyright')) $('footerCopyright').value = state.footer.copyright || '';

                updateSeoCount();
                renderStyles();
                renderThemes();
                renderFonts();
                renderSections();
                renderFooterLayouts();
                renderAnimationPresets();
                renderCursorPresets();
                renderScrollAnims();
                renderHoverEffects();
                renderCardEffects();
                renderBackgrounds();
                renderCookieStyles();
                renderIndustryTemplates();
                renderComplexityLevels();
            }

            const exportBtn = $('exportBtn');
            if (exportBtn) exportBtn.addEventListener('click', function () {
                vscode.postMessage({ command: 'exportProject', data: getStateSnapshot() });
            });
            const importBtn = $('importBtn');
            if (importBtn) importBtn.addEventListener('click', function () {
                vscode.postMessage({ command: 'importProject' });
            });

            const previewBtn = $('previewBtn');
            if (previewBtn) previewBtn.addEventListener('click', function () {
                syncStateFromInputs();
                const snapshot = getStateSnapshot();
                if (!snapshot.siteName) snapshot.siteName = 'Предпросмотр';
                if (!snapshot.sections || snapshot.sections.length === 0) {
                    showFlash('Добавьте хотя бы одну секцию для предпросмотра');
                    return;
                }
                vscode.postMessage({ command: 'showPreview', data: snapshot });
            });

            // ===== Accessibility check =====
            const checkA11yBtn = $('checkA11yBtn');
            const a11yPanel = $('a11yPanel');
            const a11yResults = $('a11yResults');
            const closeA11yBtn = $('closeA11yBtn');
            if (checkA11yBtn) checkA11yBtn.addEventListener('click', function () {
                vscode.postMessage({ command: 'runAccessibilityCheck', data: getStateSnapshot() });
            });
            if (closeA11yBtn) closeA11yBtn.addEventListener('click', function () {
                if (a11yPanel) a11yPanel.style.display = 'none';
            });

            function renderA11yIssues(issues) {
                if (!a11yResults) return;
                a11yResults.innerHTML = '';
                if (!issues || issues.length === 0) {
                    const empty = document.createElement('div');
                    empty.className = 'a11y-empty';
                    empty.innerHTML = '✅ <strong>Проблем не найдено!</strong><br><small>SEO заполнен, контраст хороший, контент в порядке.</small>';
                    a11yResults.appendChild(empty);
                    return;
                }
                issues.forEach(function (issue) {
                    const card = document.createElement('div');
                    card.className = 'a11y-issue level-' + (issue.level || 'info');
                    const header = document.createElement('div');
                    header.className = 'a11y-issue-header';
                    const icons = { error: '⛔', warning: '⚠️', info: 'ℹ️' };
                    header.innerHTML =
                        '<span>' + (icons[issue.level] || 'ℹ️') + '</span>' +
                        '<span class="a11y-issue-area">' + escapeForAttr(issue.area || '') + '</span>' +
                        '<span>' + escapeForAttr(issue.title || '') + '</span>';
                    const detail = document.createElement('div');
                    detail.className = 'a11y-issue-detail';
                    detail.textContent = issue.detail || '';
                    card.appendChild(header);
                    card.appendChild(detail);
                    a11yResults.appendChild(card);
                });
            }

            // ===== Message handler from extension =====
            window.addEventListener('message', function (event) {
                const msg = event.data;
                if (!msg || typeof msg !== 'object') return;
                if (msg.command === 'accessibilityResult') {
                    if (a11yPanel) a11yPanel.style.display = 'block';
                    renderA11yIssues(msg.issues || []);
                    if (a11yPanel) a11yPanel.scrollIntoView({ behavior: 'smooth', block: 'start' });
                } else if (msg.command === 'projectImported') {
                    applyStateFromImport(msg.data);
                    showFlash('Настройки загружены');
                } else if (msg.command === 'draftAvailable') {
                    const dr = $('draftRestore');
                    if (dr) {
                        dr.style.display = 'flex';
                        dr.dataset.draft = JSON.stringify(msg.data);
                    }
                } else if (msg.command === 'generationFailed') {
                    isGenerating = false;
                    const btn = $('generateBtn');
                    if (btn) { btn.disabled = false; btn.textContent = '✨ Создать сайт'; }
                }
            });

            // Запросим черновик при старте
            vscode.postMessage({ command: 'requestDraft' });

            // Подвязка кнопок восстановления черновика
            const restoreBtn = $('restoreDraftBtn');
            const discardBtn = $('discardDraftBtn');
            if (restoreBtn) restoreBtn.addEventListener('click', function () {
                const dr = $('draftRestore');
                if (dr && dr.dataset.draft) {
                    try {
                        applyStateFromImport(JSON.parse(dr.dataset.draft));
                        dr.style.display = 'none';
                    } catch (e) { /* битый JSON */ }
                }
            });
            if (discardBtn) discardBtn.addEventListener('click', function () {
                const dr = $('draftRestore');
                if (dr) dr.style.display = 'none';
                vscode.postMessage({ command: 'clearDraft' });
            });

            // Простое всплывающее уведомление
            function showFlash(text) {
                const flash = document.createElement('div');
                flash.style.cssText = 'position:fixed;top:20px;right:20px;padding:10px 16px;background:var(--vscode-button-background);color:var(--vscode-button-foreground);border-radius:6px;font-size:0.9rem;z-index:9999;animation:fadeOut 2.5s ease forwards;';
                flash.textContent = text;
                document.body.appendChild(flash);
                setTimeout(function () { flash.remove(); }, 2500);
            }

            // Автосохранение по изменениям секций
            const origRenderSections = renderSections;
            renderSections = function () {
                origRenderSections();
                scheduleAutosave();
            };
        })();
    </script>
</body>
</html>`;
}

module.exports = { getWebviewContent };
