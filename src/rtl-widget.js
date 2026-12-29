// rtl-widget.js -- Antigravity-style topbar RTL pill button & dropdown panel.
//
// TEMPLATE FRAGMENT. build-payload.mjs inlines this at the /*__RTL_WIDGET__*/
// marker inside src/rtl-payload.js. Do NOT wrap it in its own IIFE.

if (!document.getElementById('rtl-widget-style')) {
    var widgetStyle = document.createElement('style');
    widgetStyle.id = 'rtl-widget-style';
    widgetStyle.innerHTML = [
        '.rtl-widget-container{position:fixed!important;top:6px!important;right:148px!important;z-index:2147483647!important;display:inline-flex!important;align-items:center!important;visibility:visible!important;opacity:1!important;pointer-events:auto!important;-webkit-app-region:no-drag!important;direction:ltr!important;font-family:ui-sans-serif,system-ui,-apple-system,sans-serif!important;}',
        '.rtl-topbar-btn{display:inline-flex!important;align-items:center!important;gap:6px!important;height:26px!important;padding:0 9px!important;border-radius:7px!important;border:1px solid var(--color-token-border-default,rgba(128,128,128,0.22))!important;background:var(--color-token-dropdown-background,rgba(32,33,35,0.85))!important;color:var(--color-token-foreground,#e5e7eb)!important;font-size:12px!important;font-weight:500!important;line-height:1!important;cursor:pointer!important;user-select:none!important;transition:background-color 0.15s ease,border-color 0.15s ease!important;-webkit-app-region:no-drag!important;}',
        '.rtl-topbar-btn:hover{background:var(--color-token-input-background,rgba(128,128,128,0.2))!important;}',
        '.rtl-widget-panel{position:fixed!important;top:36px!important;right:148px!important;width:264px!important;z-index:2147483647!important;transform:scale(0.95)!important;transform-origin:top right!important;opacity:0!important;pointer-events:none!important;transition:transform 0.15s cubic-bezier(0.16,1,0.3,1),opacity 0.15s ease!important;-webkit-app-region:no-drag!important;}',
        '.rtl-widget-panel.open{transform:scale(1)!important;opacity:1!important;pointer-events:auto!important;}',
        '.rtl-panel-card{border-radius:10px!important;padding:12px!important;background:var(--color-token-dropdown-background,#18181b)!important;color:var(--color-token-foreground,#f4f4f5)!important;border:1px solid var(--color-token-border-default,rgba(128,128,128,0.25))!important;box-shadow:0 8px 24px rgba(0,0,0,0.28)!important;display:flex;flex-direction:column;gap:8px;}',
        '.rtl-sep{height:1px!important;background:var(--color-token-border-default,rgba(128,128,128,0.2))!important;margin:2px -12px!important;width:calc(100% + 24px)!important;}',
        '.rtl-kbd{display:inline-flex!important;align-items:center!important;justify-content:center!important;min-width:17px!important;height:17px!important;padding:0 4px!important;font-size:10px!important;font-weight:600!important;line-height:1!important;opacity:0.75;border:1px solid var(--color-token-border-default,rgba(128,128,128,0.25))!important;border-radius:4px!important;}',
        '.rtl-tooltip{visibility:hidden;opacity:0;transition:opacity 0.15s ease-in-out;pointer-events:none;position:absolute;bottom:100%;left:50%;transform:translateX(-50%);margin-bottom:8px;width:200px;padding:8px;border-radius:8px;box-shadow:0 4px 12px rgba(0,0,0,0.5);z-index:999999!important;white-space:normal;text-align:center;background-color:light-dark(#ffffff,#202123)!important;border:1px solid light-dark(#e5e7eb,#4d4d4d)!important;color:var(--color-token-foreground,#fff)!important;font-size:11px;line-height:1.4;}',
        '.rtl-info-icon{position:relative;display:inline-flex;align-items:center;justify-content:center;z-index:50;opacity:0.5;transition:opacity 0.15s ease-in-out;}',
        '.rtl-info-icon:hover{opacity:1;}',
        '.rtl-info-icon:hover .rtl-tooltip{visibility:visible;opacity:1;}',
        '.rtl-github-link{display:flex;align-items:center;justify-content:center;gap:8px;font-size:12px;font-weight:600;opacity:0.75;text-decoration:none;padding-top:2px;transition:opacity 0.15s ease;color:var(--color-token-foreground,#fff)!important;}',
        '.rtl-github-link:hover{opacity:1;}',
        '.rtl-range{-webkit-appearance:none!important;appearance:none!important;width:78px!important;height:16px!important;background:transparent!important;cursor:pointer!important;outline:none!important;border:none!important;padding:0!important;margin:0!important;}',
        '.rtl-range::-webkit-slider-runnable-track{width:100%!important;height:4px!important;border-radius:9999px!important;background:linear-gradient(to right,var(--color-token-charts-blue,#339cff) 0%,var(--color-token-charts-blue,#339cff) var(--range-pct,50%),rgba(128,128,128,0.38) var(--range-pct,50%),rgba(128,128,128,0.38) 100%)!important;}',
        '.rtl-range::-webkit-slider-thumb{-webkit-appearance:none!important;appearance:none!important;width:12px!important;height:12px!important;border-radius:50%!important;background:var(--color-token-charts-blue,#339cff)!important;border:2px solid var(--color-token-dropdown-background,#18181b)!important;box-shadow:0 1px 3px rgba(0,0,0,0.4)!important;margin-top:-4px!important;cursor:pointer!important;}'
    ].join('');
    document.head.appendChild(widgetStyle);
}

var widgetWrapper = document.createElement('div');
widgetWrapper.className = 'rtl-widget-container';
widgetWrapper.innerHTML = `
      <button id="rtl-topbar-btn" type="button" class="rtl-topbar-btn" title="ChatGPT RTL (Alt+R)">
        <span style="position:relative;display:inline-flex;align-items:center;justify-content:center;width:14px;height:14px;">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M2 12h20"></path><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>
        </span>
        <span>RTL</span>
      </button>

      <div id="rtl-dropdown-panel" class="rtl-widget-panel">
        <div class="rtl-panel-card">
          <div style="display:flex;align-items:center;justify-content:space-between;">
            <span style="font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:0.05em;opacity:0.7;">ChatGPT RTL</span>
            <span style="display:inline-flex;align-items:center;gap:2px;"><kbd class="rtl-kbd">Alt</kbd><span style="opacity:0.4;font-size:10px;">+</span><kbd class="rtl-kbd">R</kbd></span>
          </div>

          <div class="rtl-sep"></div>

          <div style="display:flex;justify-content:space-between;align-items:center;height:26px;">
            <span id="rtl-toggle-label" style="font-size:12px;font-weight:500;">${rtlEnabled ? 'Enabled' : 'Disabled'}</span>
            <button id="rtl-toggle-btn" type="button" style="background-color:${rtlEnabled ? 'var(--color-token-charts-blue,#339cff)' : '#555'};border:none;cursor:pointer;height:22px;width:40px;border-radius:9999px;position:relative;padding:0;">
              <span id="rtl-toggle-knob" style="margin-left:3px;transform:${rtlEnabled ? 'translateX(18px)' : 'translateX(0)'};transition:transform 0.2s;height:16px;width:16px;border-radius:9999px;background:#fff;display:block;"></span>
            </button>
          </div>

          <div id="rtl-settings-wrapper" style="opacity:${rtlEnabled ? '1' : '0.4'};pointer-events:${rtlEnabled ? 'auto' : 'none'};display:flex;flex-direction:column;gap:8px;transition:opacity 0.2s;">
            <div style="display:flex;justify-content:space-between;align-items:center;height:26px;">
              <div style="display:flex;align-items:center;gap:4px;">
                <span style="font-size:12px;font-weight:500;">Force RTL</span>
                <div class="rtl-info-icon" style="cursor:pointer;">
                  <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 -960 960 960" fill="currentColor"><path d="M450-290h60V-520H450v230Zm52.92-307.75q9.38-9.29 9.38-23.02t-9.29-23.02T480-653.07t-23.02,9.29t-9.29,23.02t9.38,23.02T480-588.46t22.92-9.29ZM480.07-100q-78.84,0-148.2-29.92T211.18-211.13T129.93-331.76T100-479.93t29.92-148.2t81.21-120.68t120.63-81.25T479.93-860t148.2,29.92t120.68,81.21t81.25,120.63T860-480.07t-29.92,148.2T748.87-211.18T628.24-129.93T480.07-100ZM480-160q134,0 227-93t93-227T707-707T480-800T253-707T160-480t93,227t227,93Zm0-320Z"></path></svg>
                  <div class="rtl-tooltip">Forces RTL layout on all elements, even if the text starts with English characters.</div>
                </div>
              </div>
              <button id="rtl-force-btn" type="button" style="background-color:${forceRTL ? 'var(--color-token-charts-blue,#339cff)' : '#555'};border:none;cursor:pointer;height:22px;width:40px;border-radius:9999px;position:relative;padding:0;">
                <span id="rtl-force-knob" style="margin-left:3px;transform:${forceRTL ? 'translateX(18px)' : 'translateX(0)'};transition:transform 0.2s;height:16px;width:16px;border-radius:9999px;background:#fff;display:block;"></span>
              </button>
            </div>

            <div class="rtl-sep"></div>

            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
              <span style="font-size:12px;font-weight:500;">FA/AR Font</span>
              <input id="rtl-fafont-input" type="text" placeholder="Default: Vazirmatn" value="${savedFaFont}" class="focus-visible:ring-token-focus h-7 w-full max-w-[8rem] rounded-lg border border-token-border bg-token-input-background px-2 text-xs text-token-text-primary shadow-sm outline-none" spellcheck="false">
            </div>

            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
              <span style="font-size:12px;font-weight:500;">EN Font</span>
              <input id="rtl-enfont-input" type="text" placeholder="Default: System" value="${savedEnFont}" class="focus-visible:ring-token-focus h-7 w-full max-w-[8rem] rounded-lg border border-token-border bg-token-input-background px-2 text-xs text-token-text-primary shadow-sm outline-none" spellcheck="false">
            </div>

            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
              <span style="font-size:12px;font-weight:500;">Code Font</span>
              <input id="rtl-codefont-input" type="text" placeholder="Default: System" value="${savedCodeFont}" class="focus-visible:ring-token-focus h-7 w-full max-w-[8rem] rounded-lg border border-token-border bg-token-input-background px-2 text-xs text-token-text-primary shadow-sm outline-none" spellcheck="false">
            </div>

            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;height:26px;">
              <span style="font-size:12px;font-weight:500;">Line Height</span>
              <div style="display:flex;align-items:center;gap:8px;">
                <input id="rtl-lh-input" type="range" min="1.2" max="2.5" step="0.1" value="${savedLH}" class="rtl-range">
                <button id="rtl-lh-reset" type="button" style="background:none;border:none;padding:0;cursor:pointer;opacity:0.6;color:inherit;font-size:13px;">↺</button>
              </div>
            </div>

            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;height:26px;">
              <span style="font-size:12px;font-weight:500;">Font Size</span>
              <div style="display:flex;align-items:center;gap:8px;">
                <input id="rtl-fs-input" type="range" min="11" max="22" step="1" value="${savedFS}" class="rtl-range">
                <button id="rtl-fs-reset" type="button" style="background:none;border:none;padding:0;cursor:pointer;opacity:0.6;color:inherit;font-size:13px;">↺</button>
              </div>
            </div>

            <div class="rtl-sep"></div>

            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;height:26px;">
              <div style="display:flex;align-items:center;gap:4px;">
                <span style="font-size:12px;font-weight:500;">Type @ with Shift+2</span>
                <div class="rtl-info-icon" style="cursor:pointer;">
                  <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 -960 960 960" fill="currentColor"><path d="M450-290h60V-520H450v230Zm52.92-307.75q9.38-9.29 9.38-23.02t-9.29-23.02T480-653.07t-23.02,9.29t-9.29,23.02t9.38,23.02T480-588.46t22.92-9.29ZM480.07-100q-78.84,0-148.2-29.92T211.18-211.13T129.93-331.76T100-479.93t29.92-148.2t81.21-120.68t120.63-81.25T479.93-860t148.2,29.92t120.68,81.21t81.25,120.63T860-480.07t-29.92,148.2T748.87-211.18T628.24-129.93T480.07-100ZM480-160q134,0 227-93t93-227T707-707T480-800T253-707T160-480t93,227t227,93Zm0-320Z"></path></svg>
                  <div class="rtl-tooltip">Automatically converts '٬' to '@' when you press Shift+2 on a Persian keyboard layout.</div>
                </div>
              </div>
              <button id="rtl-at-btn" type="button" style="background-color:${fixAtSign ? 'var(--color-token-charts-blue,#339cff)' : '#555'};border:none;cursor:pointer;height:22px;width:40px;border-radius:9999px;position:relative;padding:0;">
                <span id="rtl-at-knob" style="margin-left:3px;transform:${fixAtSign ? 'translateX(18px)' : 'translateX(0)'};transition:transform 0.2s;height:16px;width:16px;border-radius:9999px;background:#fff;display:block;"></span>
              </button>
            </div>

            <div class="rtl-sep"></div>

            <a href="https://github.com/mmnaderi/chatgpt-rtl" target="_blank" class="rtl-github-link">
              <svg height="14" width="14" viewBox="0 0 16 16" fill="currentColor"><path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z"></path></svg>
              Star on GitHub
            </a>
          </div>
        </div>
      </div>
`;
document.body.appendChild(widgetWrapper);

var _wTopbarBtn = document.getElementById('rtl-topbar-btn');
var _wPanel = document.getElementById('rtl-dropdown-panel');
var _wToggleBtn = document.getElementById('rtl-toggle-btn');
var _wToggleKnob = document.getElementById('rtl-toggle-knob');
var _wToggleLabel = document.getElementById('rtl-toggle-label');
var _wSettingsWrapper = document.getElementById('rtl-settings-wrapper');
var _wForceBtn = document.getElementById('rtl-force-btn');
var _wForceKnob = document.getElementById('rtl-force-knob');
var _wAtBtn = document.getElementById('rtl-at-btn');
var _wAtKnob = document.getElementById('rtl-at-knob');
var _wFaFontInput = document.getElementById('rtl-fafont-input');
var _wEnFontInput = document.getElementById('rtl-enfont-input');
var _wCodeFontInput = document.getElementById('rtl-codefont-input');
var _wLhInput = document.getElementById('rtl-lh-input');
var _wLhResetBtn = document.getElementById('rtl-lh-reset');
var _wFsInput = document.getElementById('rtl-fs-input');
var _wFsResetBtn = document.getElementById('rtl-fs-reset');

_wTopbarBtn.addEventListener('click', function (e) {
    e.stopPropagation();
    _wPanel.classList.toggle('open');
});

document.addEventListener('click', function (e) {
    if (!widgetWrapper.contains(e.target)) {
        _wPanel.classList.remove('open');
    }
});

function setRTLActive(next) {
    rtlEnabled = next;
    saveConfig();
    _wToggleLabel.innerText = rtlEnabled ? 'Enabled' : 'Disabled';
    _wSettingsWrapper.style.opacity = rtlEnabled ? '1' : '0.4';
    _wSettingsWrapper.style.pointerEvents = rtlEnabled ? 'auto' : 'none';
    _wToggleKnob.style.transform = rtlEnabled ? 'translateX(18px)' : 'translateX(0)';
    _wToggleBtn.style.backgroundColor = rtlEnabled ? 'var(--color-token-charts-blue,#339cff)' : '#555';
    if (rtlEnabled) startEngine(); else stopEngine();
}

document.addEventListener('keydown', function (e) {
    if (e.altKey && !e.metaKey && !e.ctrlKey && e.code === 'KeyR') {
        e.preventDefault();
        setRTLActive(!rtlEnabled);
    }
});

_wToggleBtn.addEventListener('click', function () {
    setRTLActive(!rtlEnabled);
});

_wForceBtn.addEventListener('click', function () {
    forceRTL = !forceRTL;
    saveConfig();
    _wForceKnob.style.transform = forceRTL ? 'translateX(18px)' : 'translateX(0)';
    _wForceBtn.style.backgroundColor = forceRTL ? 'var(--color-token-charts-blue,#339cff)' : '#555';
    updateDynamicCSS();
});

_wAtBtn.addEventListener('click', function () {
    fixAtSign = !fixAtSign;
    saveConfig();
    _wAtKnob.style.transform = fixAtSign ? 'translateX(18px)' : 'translateX(0)';
    _wAtBtn.style.backgroundColor = fixAtSign ? 'var(--color-token-charts-blue,#339cff)' : '#555';
});

_wFaFontInput.addEventListener('input', function () {
    savedFaFont = _wFaFontInput.value.trim();
    saveConfig();
    updateDynamicCSS();
});

_wEnFontInput.addEventListener('input', function () {
    savedEnFont = _wEnFontInput.value.trim();
    saveConfig();
    updateDynamicCSS();
});

_wCodeFontInput.addEventListener('input', function () {
    savedCodeFont = _wCodeFontInput.value.trim();
    saveConfig();
    updateDynamicCSS();
});

function syncRangeTrack(el) {
    var min = parseFloat(el.min) || 0;
    var max = parseFloat(el.max) || 100;
    var val = parseFloat(el.value) || min;
    var pct = ((val - min) / (max - min)) * 100;
    el.style.setProperty('--range-pct', pct + '%');
}
syncRangeTrack(_wLhInput);
syncRangeTrack(_wFsInput);

_wLhInput.addEventListener('input', function () {
    savedLH = _wLhInput.value;
    syncRangeTrack(_wLhInput);
    saveConfig();
    updateDynamicCSS();
});

_wLhResetBtn.addEventListener('click', function () {
    _wLhInput.value = '1.6';
    savedLH = '1.6';
    syncRangeTrack(_wLhInput);
    saveConfig();
    updateDynamicCSS();
});

_wFsInput.addEventListener('input', function () {
    savedFS = _wFsInput.value;
    syncRangeTrack(_wFsInput);
    saveConfig();
    updateDynamicCSS();
});

_wFsResetBtn.addEventListener('click', function () {
    _wFsInput.value = '14';
    savedFS = '14';
    syncRangeTrack(_wFsInput);
    saveConfig();
    updateDynamicCSS();
});
