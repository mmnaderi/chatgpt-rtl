'use strict';

// End-to-end smoke test for the ASSEMBLED, injected payload.
//
// The rtl-core unit tests cover the pure detection logic in isolation, but the
// bugs that have historically broken RTL live in the *assembled* bin/payload.js:
// an unsubstituted placeholder, the core inlined into a comment, an identifier
// collision between the core's isRTL(cp) and the payload's state variable. None
// of those show up until the whole payload is substituted and executed in a DOM.
//
// This test assembles the payload exactly as bin/index.js does at inject time,
// runs it in jsdom, and asserts it neither throws nor logs an error, mounts its
// widget, and actually directs text. `npm test` rebuilds bin/payload.js first
// (pretest), so this always exercises the current source.

const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const { JSDOM } = require('jsdom');

const payloadPath = path.join(__dirname, '..', 'bin', 'payload.js');

// Substitute placeholders the same way bin/index.js does (split/join = replace
// every occurrence, literally). If this diverges from index.js, update both.
function assemble(config) {
    let payload = fs.readFileSync(payloadPath, 'utf8');
    payload = payload.split('__FONT_BASE64__').join('AAAA');
    payload = payload.split('__RTL_CONFIG__').join(JSON.stringify(config));
    return payload;
}

function run(config) {
    // Mirror Codex's real structure: an LTR app shell (sidebar) + the conversation
    // thread inside .thread-scroll-container + a composer input outside the thread.
    const dom = new JSDOM(`<!DOCTYPE html><html><head></head><body>
        <aside class="app-shell-left-panel">
            <nav role="navigation"><a id="nav-item">مهمة جديدة</a><a>الدردشة</a></nav>
        </aside>
        <main>
            <div class="thread-scroll-container">
                <div dir="auto"><span>مرحبا كيف حالك اليوم يا صديقي</span></div>
                <p>Hello world, this is a plain English paragraph.</p>
                <div>النتيجة هي 2 + 3 = 5 تمام</div>
                <pre><code>const x = 1 + 2;</code></pre>
            </div>
            <div id="composer" contenteditable="true"><p>اكتب رسالتك هنا</p></div>
        </main>
    </body></html>`, { runScripts: 'outside-only', pretendToBeVisual: true });

    const { window } = dom;
    window.document.execCommand = () => true; // jsdom lacks it; widget uses it

    const errors = [];
    const origError = console.error;
    console.error = (...a) => { errors.push(a.map(String).join(' ')); };

    let threw = null;
    try {
        window.Function(assemble(config)).call(window);
    } catch (e) {
        threw = e;
    } finally {
        console.error = origError;
    }
    return { window, errors, threw };
}

const DEFAULT = {
    faFont: '', enFont: '', codeFont: '', lh: '1.6', textSize: '16',
    isRTL: true, directionMode: 'smart', forceRTL: false, fixAtSign: true,
    runtime: { patchVersion: '1.7.1-test', appVersion: '26.1201.41126', appBuild: '33981' }
};

test('payload executes without throwing or logging an error', () => {
    const { errors, threw } = run(DEFAULT);
    assert.strictEqual(threw, null, threw && threw.stack);
    assert.deepStrictEqual(errors, [], 'payload logged errors: ' + errors.join(' | '));
});

test('settings widget and stylesheets mount', () => {
    const { window } = run(DEFAULT);
    assert.ok(window.document.querySelector('.rtl-widget-container'), 'widget missing');
    assert.equal(window.document.getElementById('rtl-widget-trigger').tagName, 'BUTTON');
    assert.ok(window.document.getElementById('codex-rtl-baseline'), 'baseline stylesheet missing');
    assert.ok(window.document.getElementById('codex-rtl-style'), 'dynamic stylesheet missing');
});

test('settings panel opens on click, uses purple trigger, and closes with its close button or Escape', () => {
    const { window } = run(DEFAULT);
    const doc = window.document;
    const wrapper = doc.querySelector('.rtl-widget-container');
    const trigger = doc.getElementById('rtl-widget-trigger');
    const panel = doc.getElementById('rtl-widget-panel');
    const close = doc.getElementById('rtl-widget-close');
    const css = doc.getElementById('rtl-widget-style').textContent;

    assert.ok(css.includes('background-color:#7c3aed'), 'trigger must use the purple brand color');
    assert.ok(!css.includes('.rtl-widget-container:hover .rtl-widget-panel'), 'hover must not open the panel');
    assert.equal(trigger.getAttribute('aria-expanded'), 'false');
    assert.equal(panel.getAttribute('aria-hidden'), 'true');

    trigger.dispatchEvent(new window.Event('click', { bubbles: true }));
    assert.ok(wrapper.classList.contains('rtl-widget-open'));
    assert.equal(trigger.getAttribute('aria-expanded'), 'true');
    assert.equal(panel.getAttribute('aria-hidden'), 'false');
    assert.equal(panel.hasAttribute('inert'), false);

    close.dispatchEvent(new window.Event('click', { bubbles: true }));
    assert.equal(wrapper.classList.contains('rtl-widget-open'), false);
    assert.equal(panel.getAttribute('aria-hidden'), 'true');

    trigger.dispatchEvent(new window.Event('click', { bubbles: true }));
    doc.dispatchEvent(new window.KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    assert.equal(wrapper.classList.contains('rtl-widget-open'), false);
});

test('widget exposes the RTL toggle, direction mode, font presets, size, and runtime status', () => {
    const { window } = run(DEFAULT);
    const doc = window.document;
    assert.equal(doc.getElementById('rtl-toggle-btn').getAttribute('role'), 'switch');
    assert.equal(doc.getElementById('rtl-direction-mode').value, 'smart');
    assert.equal(doc.getElementById('rtl-font-preset').value, 'default');
    assert.equal(doc.getElementById('rtl-size-input').value, '16');
    assert.match(doc.getElementById('rtl-status').textContent, /ChatGPT 26\.1201\.41126/);
    assert.match(doc.getElementById('rtl-status').textContent, /Patch 1\.7\.1-test/);
});

test('widget controls update RTL state, presets, text size, and direction mode', () => {
    const { window } = run(DEFAULT);
    const doc = window.document;
    const change = () => new window.Event('change', { bubbles: true });
    const input = () => new window.Event('input', { bubbles: true });
    const originalLog = console.log;
    console.log = () => {};

    try {
        const preset = doc.getElementById('rtl-font-preset');
        preset.value = 'coding';
        preset.dispatchEvent(change());
        assert.equal(doc.getElementById('rtl-codefont-input').value, 'Menlo');
        assert.match(doc.getElementById('codex-rtl-style').textContent, /Menlo/);

        const size = doc.getElementById('rtl-size-input');
        size.value = '20';
        size.dispatchEvent(input());
        assert.equal(doc.getElementById('rtl-size-value').textContent, '20px');
        assert.match(doc.getElementById('codex-rtl-style').textContent, /font-size:20px!important/);

        const mode = doc.getElementById('rtl-direction-mode');
        mode.value = 'force';
        mode.dispatchEvent(change());
        assert.match(doc.getElementById('codex-rtl-style').textContent, /direction:rtl!important/);
        assert.match(doc.getElementById('rtl-status').textContent, /forced RTL/);

        doc.getElementById('rtl-toggle-btn').dispatchEvent(new window.Event('click', { bubbles: true }));
        assert.equal(doc.getElementById('rtl-toggle-btn').getAttribute('aria-checked'), 'false');
        assert.equal(doc.getElementById('codex-rtl-baseline'), null);
    } finally {
        console.log = originalLog;
    }
});

test('settings widget stays above desktop-shell stacking contexts', () => {
    const { window } = run(DEFAULT);
    const css = window.document.getElementById('rtl-widget-style').textContent;
    assert.ok(
        css.includes('.rtl-widget-container{position:fixed!important;bottom:16px!important;right:16px!important;z-index:2147483647!important;display:block!important;visibility:visible!important;opacity:1!important;pointer-events:auto!important;'),
        'widget must remain visible above desktop-shell overlays'
    );
});

test('Arabic block gets dir=rtl, English stays LTR', () => {
    const { window } = run(DEFAULT);
    const arabic = window.document.querySelector('.thread-scroll-container > div:nth-child(1)');
    const english = window.document.querySelector('.thread-scroll-container > p');
    assert.strictEqual(arabic.getAttribute('dir'), 'rtl');
    assert.notStrictEqual(english.getAttribute('dir'), 'rtl');
});

test('RTL is scoped to the conversation: sidebar/chrome stays LTR', () => {
    const { window } = run(DEFAULT);
    const navItem = window.document.getElementById('nav-item'); // Arabic sidebar link
    // The engine must NOT stamp dir=rtl on app chrome, even though it is Arabic.
    assert.notStrictEqual(navItem.getAttribute('dir'), 'rtl');
    // And the baseline stylesheet must not target bare (unscoped) prose selectors.
    const css = window.document.getElementById('codex-rtl-baseline').textContent;
    assert.ok(css.includes('.thread-scroll-container'), 'baseline CSS should be scoped to the thread');
    assert.ok(!/(^|,|\})\s*div\s*\{unicode-bidi:plaintext/.test(css), 'baseline must not flip every div');
});

test('bare arithmetic is isolated as an LTR island', () => {
    const { window } = run(DEFAULT);
    const island = window.document.querySelector('[data-rtl-island]');
    assert.ok(island, 'no math island created');
    assert.strictEqual(island.textContent, '2 + 3 = 5');
    assert.strictEqual(island.style.direction, 'ltr');
});

test('code stays LTR', () => {
    const { window } = run(DEFAULT);
    assert.strictEqual(window.document.querySelector('pre').getAttribute('dir'), 'ltr');
});

test('Code Font also targets Codex terminal rows', () => {
    const { window } = run(Object.assign({}, DEFAULT, { codeFont: 'JetBrainsMono Nerd Font' }));
    const css = window.document.getElementById('codex-rtl-style').textContent;
    assert.ok(
        css.includes(".xterm-dom-renderer-owner-1 .xterm-rows{font-family:'JetBrainsMono Nerd Font', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace!important;}"),
        'terminal rows should inherit the configured Code Font'
    );
});

test('disabled config (isRTL:false) still loads and mounts the widget', () => {
    const { errors, threw, window } = run(Object.assign({}, DEFAULT, { isRTL: false }));
    assert.strictEqual(threw, null, threw && threw.stack);
    assert.deepStrictEqual(errors, []);
    assert.ok(window.document.querySelector('.rtl-widget-container'), 'widget should still mount when disabled');
    assert.ok(!window.document.getElementById('codex-rtl-baseline'), 'engine should not apply when disabled');
});
