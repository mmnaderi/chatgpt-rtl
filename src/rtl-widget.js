// rtl-widget.js -- the floating settings panel.
//
// TEMPLATE FRAGMENT. build-payload.mjs inlines this at the /*__RTL_WIDGET__*/
// marker inside src/rtl-payload.js, so it runs in the same scope as the engine
// and can read/write the state vars (rtlEnabled, forceRTL, savedFaFont, ...) and call
// the lifecycle functions (startEngine, stopEngine, updateDynamicCSS, saveConfig)
// directly. Do NOT wrap it in its own IIFE.

if (!document.getElementById('rtl-widget-style')) {
    var widgetStyle = document.createElement('style');
    widgetStyle.id = 'rtl-widget-style';
    widgetStyle.innerHTML = [
        // ChatGPT's desktop shell can introduce high stacking contexts. Keep this
        // app-owned control above them so a successful renderer injection is visible.
        '.rtl-widget-container{position:fixed!important;bottom:16px!important;right:16px!important;z-index:2147483647!important;display:block!important;visibility:visible!important;opacity:1!important;pointer-events:auto!important;direction:ltr;font-family:inherit;}',
        '.rtl-widget-container.rtl-widget-fa,.rtl-widget-container.rtl-widget-fa *{direction:rtl!important;text-align:right!important;unicode-bidi:isolate!important;}',
        '.rtl-widget-container.rtl-widget-fa .rtl-setting-row{flex-direction:row-reverse!important;}',
        '.rtl-widget-container.rtl-widget-fa .rtl-widget-close{right:auto!important;left:9px!important;}',
        '.rtl-widget-container.rtl-widget-fa .rtl-font-input{direction:ltr!important;text-align:left!important;}',
        '.rtl-widget-container.rtl-widget-fa .rtl-control-ltr{direction:ltr!important;text-align:left!important;}',
        '.rtl-widget-container.rtl-widget-fa .rtl-widget-heading{text-align:center!important;}',
        '.rtl-widget-trigger{width:40px;height:40px;display:flex;align-items:center;justify-content:center;border:0;border-radius:9999px;background-color:#7c3aed;color:#fff;cursor:pointer;box-shadow:0 4px 14px rgba(109,40,217,.38);transition:transform .2s ease,background-color .2s ease,box-shadow .2s ease;}',
        '.rtl-widget-trigger:hover{transform:scale(1.08);background-color:#6d28d9;box-shadow:0 6px 18px rgba(109,40,217,.5);}',
        '.rtl-widget-trigger:focus-visible,.rtl-widget-close:focus-visible{outline:2px solid #c4b5fd;outline-offset:3px;}',
        '.rtl-widget-panel{position:absolute;bottom:0;right:0;width:270px;max-height:80vh;overflow-y:auto;transform:scale(.92);transform-origin:bottom right;opacity:0;pointer-events:none;transition:transform .2s ease,opacity .2s ease;}',
        '.rtl-widget-container.rtl-widget-open .rtl-widget-panel{transform:scale(1);opacity:1;pointer-events:auto;}',
        '.rtl-widget-close{position:absolute;top:8px;right:9px;width:26px;height:26px;display:flex;align-items:center;justify-content:center;border:0;border-radius:9999px;background:transparent;color:var(--color-token-text-secondary,#a0a0a0);cursor:pointer;font-size:20px;line-height:1;transition:background-color .15s ease,color .15s ease;}',
        '.rtl-widget-close:hover{background:rgba(124,58,237,.14);color:#7c3aed;}',
        '.rtl-tooltip{visibility:hidden;opacity:0;transition:opacity 0.15s ease-in-out;pointer-events:none;position:absolute;bottom:100%;left:50%;transform:translateX(-50%);margin-bottom:8px;width:200px;padding:8px;border-radius:8px;box-shadow:0 4px 12px rgba(0,0,0,0.5);z-index:999999!important;white-space:normal;text-align:center;background-color:light-dark(#ffffff,#202123)!important;border:1px solid light-dark(#e5e7eb,#4d4d4d)!important;color:var(--color-token-foreground,#fff)!important;font-size:11px;line-height:1.4;}',
        '.rtl-tooltip::after{content:"";position:absolute;top:100%;left:50%;transform:translateX(-50%);border-width:5px;border-style:solid;border-color:light-dark(#e5e7eb,#4d4d4d) transparent transparent transparent!important;}',
        '.rtl-info-icon{position:relative;display:inline-flex;align-items:center;justify-content:center;z-index:50;opacity:0.5;transition:opacity 0.15s ease-in-out;}',
        '.rtl-info-icon:hover{opacity:1;}',
        '.rtl-info-icon:hover .rtl-tooltip{visibility:visible;opacity:1;}',
        '.rtl-github-link{display:flex;align-items:center;justify-content:center;gap:8px;font-size:12px;font-weight:600;opacity:0.7;text-decoration:none;padding-top:4px;padding-bottom:2px;transition:all 0.15s ease-in-out;color:var(--color-token-foreground,#fff)!important;}',
        '.rtl-github-link:hover{opacity:1;color:#ffd700!important;}'
    ].join('');
    document.head.appendChild(widgetStyle);
}

var FONT_PRESETS = {
    default: { fa: '', en: '', code: '' },
    macos: { fa: '', en: 'Helvetica Neue', code: 'Menlo' },
    coding: { fa: '', en: '', code: 'Menlo' }
};

var UI_TEXT = {
    en: {
        openSettings: 'Open RTL settings', closeSettings: 'Close RTL settings', settingsDialog: 'RTL settings',
        heading: 'ChatGPT Smart RTL', enabled: 'Enabled', disabled: 'Disabled', language: 'Panel language',
        english: 'English', persian: 'فارسی', textDirection: 'Text direction', smartDetection: 'Smart detection',
        forceRtl: 'Force RTL', fontSource: 'Font source', codexFont: 'Use Codex selected font',
        repositoryFont: 'Use this extension font', fontPreset: 'Font preset', defaultFont: 'Default (Vazirmatn)',
        macosFont: 'macOS readable', codingFont: 'Coding (Menlo)', custom: 'Custom', faFont: 'FA/AR Font',
        enFont: 'EN Font', codeFont: 'Code Font', lineHeight: 'Line height', textSize: 'Text size',
        atSign: 'Type @ with Shift+2', atSignHelp: "Converts '٬' to '@' when you press Shift+2 on a Persian keyboard layout.",
        github: 'Star on GitHub', defaultFaFont: 'Default: Vazirmatn', defaultSystemFont: 'Default: System',
        fontControlsDisabled: 'Font controls are disabled while Codex controls typography.'
    },
    fa: {
        openSettings: 'باز کردن تنظیمات راست‌چین', closeSettings: 'بستن تنظیمات راست‌چین', settingsDialog: 'تنظیمات راست‌چین',
        heading: 'راست‌چین هوشمند ChatGPT', enabled: 'فعال', disabled: 'غیرفعال', language: 'زبان پنل',
        english: 'English', persian: 'فارسی', textDirection: 'جهت متن', smartDetection: 'تشخیص هوشمند',
        forceRtl: 'راست‌چین اجباری', fontSource: 'منبع فونت', codexFont: 'فونت انتخاب‌شده در Codex',
        repositoryFont: 'فونت افزونه (Vazirmatn)', fontPreset: 'الگوی فونت', defaultFont: 'پیش‌فرض (Vazirmatn)',
        macosFont: 'خوانا در macOS', codingFont: 'کدنویسی (Menlo)', custom: 'دلخواه', faFont: 'فونت فارسی/عربی',
        enFont: 'فونت انگلیسی', codeFont: 'فونت کد', lineHeight: 'فاصلهٔ خطوط', textSize: 'اندازهٔ متن',
        atSign: 'نوشتن @ با Shift+2', atSignHelp: "با فشردن Shift+2 در چیدمان فارسی، «٬» را به «@» تبدیل می‌کند.",
        github: 'مشاهده در گیت‌هاب', defaultFaFont: 'پیش‌فرض: Vazirmatn', defaultSystemFont: 'پیش‌فرض: سیستم',
        fontControlsDisabled: 'وقتی Codex فونت را تعیین می‌کند، تنظیمات فونت افزونه غیرفعال است.'
    }
};

function t(key) {
    var dictionary = UI_TEXT[settingsLanguage] || UI_TEXT.en;
    return dictionary[key] || UI_TEXT.en[key] || key;
}

function currentFontPreset() {
    for (var key in FONT_PRESETS) {
        var preset = FONT_PRESETS[key];
        if (savedFaFont === preset.fa && savedEnFont === preset.en && savedCodeFont === preset.code) return key;
    }
    return 'custom';
}

var widgetWrapper = document.createElement('div');
widgetWrapper.className = 'rtl-widget-container';
widgetWrapper.innerHTML = `
      <button id="rtl-widget-trigger" class="rtl-widget-trigger" type="button" aria-label="${t('openSettings')}" aria-expanded="false" aria-controls="rtl-widget-panel" title="${t('openSettings')}">
        <svg height="20" width="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M2 12h20"></path><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>
      </button>

      <div id="rtl-widget-panel" class="rtl-widget-panel" role="dialog" aria-label="${t('settingsDialog')}" aria-hidden="true" inert>
        <div class="relative flex max-h-full min-h-0 flex-col rounded-3xl bg-token-dropdown-background pt-3 border border-token-border-default shadow-md">
          <div class="flex flex-col gap-2 px-3 pb-3 pt-0 w-full h-full" style="display: flex; flex-direction: column; gap: 8px;">

            <div class="border-b border-token-border-default pb-2 mb-1 text-center" style="text-align: center !important;">
                <div class="rtl-widget-heading electron:heading-lg heading-base truncate text-center" data-i18n="heading" style="color: var(--color-token-foreground); display: flex !important; justify-content: center !important; text-align: center; width: 100%;">${t('heading')}</div>
                <button id="rtl-widget-close" class="rtl-widget-close" type="button" aria-label="${t('closeSettings')}" title="${t('closeSettings')}">×</button>
            </div>

            <div class="flex items-center justify-between gap-4 px-1" style="display: flex; justify-content: space-between; align-items: center;">
              <span id="rtl-toggle-label" class="font-medium text-xs" style="font-size: 12px; color: var(--color-token-foreground);">${rtlEnabled ? t('enabled') : t('disabled')}</span>
              <button id="rtl-toggle-btn" type="button" role="switch" aria-checked="${rtlEnabled ? 'true' : 'false'}" aria-label="${t('settingsDialog')}" style="background-color: ${rtlEnabled ? 'var(--color-token-charts-blue, #339cff)' : '#555'}; border: none; cursor: pointer; height: 24px; width: 44px; border-radius: 9999px; position: relative;">
                <span id="rtl-toggle-knob" style="margin-left: 4px; transform: ${rtlEnabled ? 'translateX(20px)' : 'translateX(0)'}; transition: transform 0.2s; height: 16px; width: 16px; border-radius: 9999px; background: #fff; display: block;"></span>
              </button>
            </div>

            <div class="rtl-setting-row" style="display: flex; justify-content: space-between; align-items: center; gap: 8px;">
              <span data-i18n="language" class="font-medium text-xs" style="font-size: 12px; color: var(--color-token-foreground);">${t('language')}</span>
              <select id="rtl-language" aria-label="${t('language')}" class="h-7 rounded-lg border border-token-border bg-token-input-background px-2 text-xs text-token-text-primary shadow-sm outline-none" style="max-width: 145px; cursor: pointer;">
                <option value="en" ${settingsLanguage === 'en' ? 'selected' : ''}>${t('english')}</option>
                <option value="fa" ${settingsLanguage === 'fa' ? 'selected' : ''}>${t('persian')}</option>
              </select>
            </div>

            <div id="rtl-settings-wrapper" style="position: relative; z-index: 10; opacity: ${rtlEnabled ? '1' : '0.4'}; pointer-events: ${rtlEnabled ? 'auto' : 'none'}; display: flex; flex-direction: column; gap: 8px; transition: opacity 0.3s;">
                <div class="rtl-setting-row" style="display: flex; justify-content: space-between; align-items: center; gap: 8px;">
                  <span data-i18n="textDirection" class="font-medium text-xs" style="font-size: 12px; color: var(--color-token-foreground);">${t('textDirection')}</span>
                  <select id="rtl-direction-mode" aria-label="Text direction mode" class="h-7 rounded-lg border border-token-border bg-token-input-background px-2 text-xs text-token-text-primary shadow-sm outline-none" style="max-width: 145px; cursor: pointer;">
                    <option value="smart" ${directionMode === 'smart' ? 'selected' : ''}>${t('smartDetection')}</option>
                    <option value="force" ${directionMode === 'force' ? 'selected' : ''}>${t('forceRtl')}</option>
                  </select>
                </div>

                <div class="h-px bg-token-border-default w-full"></div>

                <div class="rtl-setting-row" style="display: flex; justify-content: space-between; align-items: center; gap: 8px;">
                  <span data-i18n="fontSource" class="font-medium text-xs" style="font-size: 12px; color: var(--color-token-foreground);">${t('fontSource')}</span>
                  <select id="rtl-font-mode" aria-label="${t('fontSource')}" class="h-7 rounded-lg border border-token-border bg-token-input-background px-2 text-xs text-token-text-primary shadow-sm outline-none" style="max-width: 145px; cursor: pointer;">
                    <option value="codex" ${fontMode === 'codex' ? 'selected' : ''}>${t('codexFont')}</option>
                    <option value="repo" ${fontMode === 'repo' ? 'selected' : ''}>${t('repositoryFont')}</option>
                  </select>
                </div>

                <div id="rtl-font-controls" style="display: flex; flex-direction: column; gap: 8px;">
                <div class="rtl-setting-row" style="display: flex; justify-content: space-between; align-items: center; gap: 8px;">
                  <span data-i18n="fontPreset" class="font-medium text-xs" style="font-size: 12px; color: var(--color-token-foreground);">${t('fontPreset')}</span>
                  <select id="rtl-font-preset" aria-label="Font preset" class="h-7 rounded-lg border border-token-border bg-token-input-background px-2 text-xs text-token-text-primary shadow-sm outline-none" style="max-width: 145px; cursor: pointer;">
                    <option value="default" ${currentFontPreset() === 'default' ? 'selected' : ''}>${t('defaultFont')}</option>
                    <option value="macos" ${currentFontPreset() === 'macos' ? 'selected' : ''}>${t('macosFont')}</option>
                    <option value="coding" ${currentFontPreset() === 'coding' ? 'selected' : ''}>${t('codingFont')}</option>
                    <option value="custom" ${currentFontPreset() === 'custom' ? 'selected' : ''}>${t('custom')}</option>
                  </select>
                </div>

                <div class="rtl-setting-row" style="display: flex; justify-content: space-between; align-items: center; gap: 8px;">
                  <span data-i18n="faFont" class="font-medium text-xs" style="font-size: 12px; color: var(--color-token-foreground);">${t('faFont')}</span>
                  <input id="rtl-fafont-input" type="text" placeholder="${t('defaultFaFont')}" value="${savedFaFont}" class="rtl-font-input focus-visible:ring-token-focus h-7 w-full max-w-[8.5rem] rounded-lg border border-token-border bg-token-input-background px-2 text-xs text-token-text-primary shadow-sm outline-none focus-visible:ring-2 max-sm:max-w-none" spellcheck="false">
                </div>

                <div class="rtl-setting-row" style="display: flex; justify-content: space-between; align-items: center; gap: 8px;">
                  <span data-i18n="enFont" class="font-medium text-xs" style="font-size: 12px; color: var(--color-token-foreground);">${t('enFont')}</span>
                  <input id="rtl-enfont-input" type="text" placeholder="${t('defaultSystemFont')}" value="${savedEnFont}" class="rtl-font-input focus-visible:ring-token-focus h-7 w-full max-w-[8.5rem] rounded-lg border border-token-border bg-token-input-background px-2 text-xs text-token-text-primary shadow-sm outline-none focus-visible:ring-2 max-sm:max-w-none" spellcheck="false">
                </div>

                <div class="rtl-setting-row" style="display: flex; justify-content: space-between; align-items: center; gap: 8px;">
                  <span data-i18n="codeFont" class="font-medium text-xs" style="font-size: 12px; color: var(--color-token-foreground);">${t('codeFont')}</span>
                  <input id="rtl-codefont-input" type="text" placeholder="${t('defaultSystemFont')}" value="${savedCodeFont}" class="rtl-font-input focus-visible:ring-token-focus h-7 w-full max-w-[8.5rem] rounded-lg border border-token-border bg-token-input-background px-2 text-xs text-token-text-primary shadow-sm outline-none focus-visible:ring-2 max-sm:max-w-none" spellcheck="false">
                </div>
                </div>

                <div class="rtl-setting-row" style="display: flex; justify-content: space-between; align-items: center; gap: 8px; height: 28px;">
                  <span data-i18n="lineHeight" class="font-medium text-xs" style="font-size: 12px; color: var(--color-token-foreground);">${t('lineHeight')}</span>
                  <div style="display: flex; align-items: center; gap: 8px;">
                    <input id="rtl-lh-input" type="range" min="1.2" max="2.5" step="0.1" value="${savedLH}" style="width: 80px; cursor: pointer; accent-color: var(--color-token-charts-blue, #339cff);">
                    <button id="rtl-lh-reset" type="button" class="text-token-text-primary opacity-50 hover:opacity-100 transition-opacity cursor-pointer text-sm" style="background: none; border: none; padding: 0;">↺</button>
                  </div>
                </div>

                <div class="rtl-setting-row" style="display: flex; justify-content: space-between; align-items: center; gap: 8px; height: 28px;">
                  <span class="font-medium text-xs" style="font-size: 12px; color: var(--color-token-foreground);"><span data-i18n="textSize">${t('textSize')}</span> <span id="rtl-size-value">${savedTextSize}px</span></span>
                  <div style="display: flex; align-items: center; gap: 8px;">
                    <input id="rtl-size-input" type="range" min="13" max="22" step="1" value="${savedTextSize}" aria-label="Text size" style="width: 80px; cursor: pointer; accent-color: var(--color-token-charts-blue, #339cff);">
                    <button id="rtl-size-reset" type="button" class="text-token-text-primary opacity-50 hover:opacity-100 transition-opacity cursor-pointer text-sm" style="background: none; border: none; padding: 0;">↺</button>
                  </div>
                </div>

                <div class="h-px bg-token-border-default w-full"></div>

                <div class="rtl-setting-row" style="display: flex; justify-content: space-between; align-items: center; gap: 8px;">
                  <div style="display: flex; align-items: center; gap: 4px;">
                    <span data-i18n="atSign" class="font-medium text-xs" style="font-size: 12px; color: var(--color-token-foreground);">${t('atSign')}</span>
                    <div class="rtl-info-icon" style="color: var(--color-token-foreground); cursor: pointer; margin-left: 2px;">
                      <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 -960 960 960" fill="currentColor"><path d="M450-290h60V-520H450v230Zm52.92-307.75q9.38-9.29 9.38-23.02t-9.29-23.02T480-653.07t-23.02,9.29t-9.29,23.02t9.38,23.02T480-588.46t22.92-9.29ZM480.07-100q-78.84,0-148.2-29.92T211.18-211.13T129.93-331.76T100-479.93t29.92-148.2t81.21-120.68t120.63-81.25T479.93-860t148.2,29.92t120.68,81.21t81.25,120.63T860-480.07t-29.92,148.2T748.87-211.18T628.24-129.93T480.07-100ZM480-160q134,0 227-93t93-227T707-707T480-800T253-707T160-480t93,227t227,93Zm0-320Z"></path></svg>
                      <div data-i18n="atSignHelp" class="rtl-tooltip">${t('atSignHelp')}</div>
                    </div>
                  </div>
                  <button id="rtl-at-btn" type="button" style="background-color: ${fixAtSign ? 'var(--color-token-charts-blue, #339cff)' : '#555'}; border: none; cursor: pointer; height: 24px; width: 44px; border-radius: 9999px; position: relative;">
                    <span id="rtl-at-knob" style="margin-left: 4px; transform: ${fixAtSign ? 'translateX(20px)' : 'translateX(0)'}; transition: transform 0.2s; height: 16px; width: 16px; border-radius: 9999px; background: #fff; display: block;"></span>
                  </button>
                </div>

                <div class="h-px bg-token-border-default w-full"></div>

                <div id="rtl-status" role="status" style="font-size: 10px; line-height: 1.45; color: var(--color-token-text-secondary, #a0a0a0); text-align: center;"></div>

                <a href="https://github.com/mmnaderi/chatgpt-rtl" target="_blank" class="rtl-github-link">
                  <svg height="14" width="14" viewBox="0 0 16 16" fill="currentColor"><path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z"></path></svg>
                  <span data-i18n="github">${t('github')}</span>
                </a>
            </div>
          </div>
        </div>
      </div>
`;
document.body.appendChild(widgetWrapper);

var _wTrigger = document.getElementById('rtl-widget-trigger');
var _wPanel = document.getElementById('rtl-widget-panel');
var _wClose = document.getElementById('rtl-widget-close');
var _wToggleBtn = document.getElementById('rtl-toggle-btn');
var _wToggleKnob = document.getElementById('rtl-toggle-knob');
var _wToggleLabel = document.getElementById('rtl-toggle-label');
var _wLanguage = document.getElementById('rtl-language');
var _wSettingsWrapper = document.getElementById('rtl-settings-wrapper');
var _wDirectionMode = document.getElementById('rtl-direction-mode');
var _wFontMode = document.getElementById('rtl-font-mode');
var _wFontControls = document.getElementById('rtl-font-controls');
var _wFontPreset = document.getElementById('rtl-font-preset');
var _wAtBtn = document.getElementById('rtl-at-btn');
var _wAtKnob = document.getElementById('rtl-at-knob');
var _wFaFontInput = document.getElementById('rtl-fafont-input');
var _wEnFontInput = document.getElementById('rtl-enfont-input');
var _wCodeFontInput = document.getElementById('rtl-codefont-input');
var _wLhInput = document.getElementById('rtl-lh-input');
var _wLhResetBtn = document.getElementById('rtl-lh-reset');
var _wSizeInput = document.getElementById('rtl-size-input');
var _wSizeValue = document.getElementById('rtl-size-value');
var _wSizeResetBtn = document.getElementById('rtl-size-reset');
var _wStatus = document.getElementById('rtl-status');

function setWidgetOpen(open) {
    widgetWrapper.classList.toggle('rtl-widget-open', open);
    _wTrigger.setAttribute('aria-expanded', open ? 'true' : 'false');
    _wPanel.setAttribute('aria-hidden', open ? 'false' : 'true');
    if (open) _wPanel.removeAttribute('inert'); else _wPanel.setAttribute('inert', '');
}

_wTrigger.addEventListener('click', function () {
    setWidgetOpen(!widgetWrapper.classList.contains('rtl-widget-open'));
});

_wClose.addEventListener('click', function () {
    setWidgetOpen(false);
    _wTrigger.focus();
});

document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && widgetWrapper.classList.contains('rtl-widget-open')) {
        setWidgetOpen(false);
        _wTrigger.focus();
    }
});

function updateWidgetStatus() {
    var app = runtimeInfo.appVersion ? 'ChatGPT ' + runtimeInfo.appVersion : 'ChatGPT';
    var patch = runtimeInfo.patchVersion ? runtimeInfo.patchVersion : '—';
    if (settingsLanguage === 'fa') {
        _wStatus.textContent = app + ' · نگارش پچ ' + patch + ' · راست‌چین ' + (rtlEnabled ? 'فعال' : 'غیرفعال') + ' · ' + (directionMode === 'smart' ? 'تشخیص هوشمند' : 'راست‌چین اجباری');
        return;
    }
    _wStatus.textContent = app + ' · Patch ' + patch + ' · RTL ' + (rtlEnabled ? 'on' : 'off') + ' · ' + (directionMode === 'smart' ? 'smart detection' : 'forced RTL');
}

function refreshFontPreset() {
    _wFontPreset.value = currentFontPreset();
}

function setOptionText(select, value, text) {
    var option = select.querySelector('option[value="' + value + '"]');
    if (option) option.textContent = text;
}

function syncFontModeState() {
    var usingRepositoryFont = fontMode === 'repo';
    _wFontControls.style.opacity = usingRepositoryFont ? '1' : '0.45';
    _wFontControls.style.pointerEvents = usingRepositoryFont ? 'auto' : 'none';
    _wFontControls.title = usingRepositoryFont ? '' : t('fontControlsDisabled');
    [_wFontPreset, _wFaFontInput, _wEnFontInput, _wCodeFontInput].forEach(function (control) {
        control.disabled = !usingRepositoryFont;
    });
}

function applyWidgetLocale() {
    var isPersian = settingsLanguage === 'fa';
    widgetWrapper.classList.toggle('rtl-widget-fa', isPersian);
    widgetWrapper.lang = isPersian ? 'fa' : 'en';
    widgetWrapper.dir = isPersian ? 'rtl' : 'ltr';
    widgetWrapper.querySelectorAll('[data-i18n]').forEach(function (el) {
        el.textContent = t(el.getAttribute('data-i18n'));
    });
    _wTrigger.setAttribute('aria-label', t('openSettings'));
    _wTrigger.title = t('openSettings');
    _wPanel.setAttribute('aria-label', t('settingsDialog'));
    _wClose.setAttribute('aria-label', t('closeSettings'));
    _wClose.title = t('closeSettings');
    _wToggleBtn.setAttribute('aria-label', t('settingsDialog'));
    _wLanguage.setAttribute('aria-label', t('language'));
    _wDirectionMode.setAttribute('aria-label', t('textDirection'));
    _wFontMode.setAttribute('aria-label', t('fontSource'));
    _wFontPreset.setAttribute('aria-label', t('fontPreset'));
    _wFaFontInput.placeholder = t('defaultFaFont');
    _wEnFontInput.placeholder = t('defaultSystemFont');
    _wCodeFontInput.placeholder = t('defaultSystemFont');
    setOptionText(_wLanguage, 'en', t('english'));
    setOptionText(_wLanguage, 'fa', t('persian'));
    setOptionText(_wDirectionMode, 'smart', t('smartDetection'));
    setOptionText(_wDirectionMode, 'force', t('forceRtl'));
    setOptionText(_wFontMode, 'codex', t('codexFont'));
    setOptionText(_wFontMode, 'repo', t('repositoryFont'));
    setOptionText(_wFontPreset, 'default', t('defaultFont'));
    setOptionText(_wFontPreset, 'macos', t('macosFont'));
    setOptionText(_wFontPreset, 'coding', t('codingFont'));
    setOptionText(_wFontPreset, 'custom', t('custom'));
    _wToggleLabel.innerText = rtlEnabled ? t('enabled') : t('disabled');
    syncFontModeState();
    updateWidgetStatus();
}

_wToggleBtn.addEventListener('click', function () {
    rtlEnabled = !rtlEnabled;
    saveConfig();
    _wToggleLabel.innerText = rtlEnabled ? t('enabled') : t('disabled');
    _wSettingsWrapper.style.opacity = rtlEnabled ? '1' : '0.4';
    _wSettingsWrapper.style.pointerEvents = rtlEnabled ? 'auto' : 'none';
    _wToggleKnob.style.transform = rtlEnabled ? 'translateX(20px)' : 'translateX(0)';
    _wToggleBtn.style.backgroundColor = rtlEnabled ? 'var(--color-token-charts-blue, #339cff)' : '#555';
    _wToggleBtn.setAttribute('aria-checked', rtlEnabled ? 'true' : 'false');
    updateWidgetStatus();
    if (rtlEnabled) startEngine(); else stopEngine();
});

_wDirectionMode.addEventListener('change', function () {
    directionMode = _wDirectionMode.value === 'force' ? 'force' : 'smart';
    forceRTL = directionMode === 'force';
    saveConfig();
    updateDynamicCSS();
    processAll();
    updateWidgetStatus();
});

_wLanguage.addEventListener('change', function () {
    settingsLanguage = _wLanguage.value === 'fa' ? 'fa' : 'en';
    saveConfig();
    applyWidgetLocale();
});

_wFontMode.addEventListener('change', function () {
    fontMode = _wFontMode.value === 'codex' ? 'codex' : 'repo';
    saveConfig();
    syncFontModeState();
    updateDynamicCSS();
});

_wAtBtn.addEventListener('click', function () {
    fixAtSign = !fixAtSign;
    saveConfig();
    _wAtKnob.style.transform = fixAtSign ? 'translateX(20px)' : 'translateX(0)';
    _wAtBtn.style.backgroundColor = fixAtSign ? 'var(--color-token-charts-blue, #339cff)' : '#555';
});

_wFaFontInput.addEventListener('input', function () {
    savedFaFont = safeFontName(_wFaFontInput.value);
    _wFaFontInput.value = savedFaFont;
    saveConfig();
    updateDynamicCSS();
    refreshFontPreset();
});

_wEnFontInput.addEventListener('input', function () {
    savedEnFont = safeFontName(_wEnFontInput.value);
    _wEnFontInput.value = savedEnFont;
    saveConfig();
    updateDynamicCSS();
    refreshFontPreset();
});

_wCodeFontInput.addEventListener('input', function () {
    savedCodeFont = safeFontName(_wCodeFontInput.value);
    _wCodeFontInput.value = savedCodeFont;
    saveConfig();
    updateDynamicCSS();
    refreshFontPreset();
});

_wFontPreset.addEventListener('change', function () {
    var preset = FONT_PRESETS[_wFontPreset.value];
    if (!preset) return;
    savedFaFont = preset.fa;
    savedEnFont = preset.en;
    savedCodeFont = preset.code;
    _wFaFontInput.value = savedFaFont;
    _wEnFontInput.value = savedEnFont;
    _wCodeFontInput.value = savedCodeFont;
    saveConfig();
    updateDynamicCSS();
});

_wLhInput.addEventListener('input', function () {
    savedLH = _wLhInput.value;
    saveConfig();
    updateDynamicCSS();
});

_wSizeInput.addEventListener('input', function () {
    savedTextSize = _wSizeInput.value;
    _wSizeValue.textContent = savedTextSize + 'px';
    saveConfig();
    updateDynamicCSS();
});

_wSizeResetBtn.addEventListener('click', function () {
    _wSizeInput.value = '16';
    savedTextSize = '16';
    _wSizeValue.textContent = '16px';
    saveConfig();
    updateDynamicCSS();
});

applyWidgetLocale();

_wLhResetBtn.addEventListener('click', function () {
    _wLhInput.value = '1.6';
    savedLH = '1.6';
    saveConfig();
    updateDynamicCSS();
});
