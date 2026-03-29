# Alert Silencer

A lightweight Chrome extension that silently suppresses `alert`, `confirm`, and `prompt` dialogs. Useful for automating pages that throw annoying dialogs or for testing environments where blocking popups are disruptive.

## What It Does

| Dialog | Default Return Value | Behavior |
|--------|-----------------------|----------|
| `alert()` | `undefined` | Silently suppressed |
| `confirm()` | `true` | Auto-accepts |
| `prompt()` | `""` (empty string) | Returns empty string |

## Installation

1. Clone or download this repository
2. Open Chrome and navigate to `chrome://extensions/`
3. Enable **Developer mode** (toggle in top-right corner)
4. Click **Load unpacked** and select this project folder

## Usage

Once installed, the extension runs automatically on all pages. No UI, no clicks needed.

### Listening for Silenced Alerts

If you need to track what was silenced (e.g., in a test or automation script):

```javascript
document.addEventListener('alertSilenced', e => {
  console.log(e.detail);
  // { type: 'alert', message: 'Hello', returnValue: undefined, time: Date }
});
```

### Accessing the Log

All intercepted calls are stored in `window.__intercepted__`:

```javascript
console.log(window.__intercepted__);
// [{ type, message, returnValue, time }, ...]
```

### Customizing Return Values

To change the return values, edit `silence.js` lines 49-52:

```javascript
win.alert   = intercept('alert',   undefined);  // change to false to just suppress
win.confirm = intercept('confirm', true);        // change to false to auto-cancel
win.prompt  = intercept('prompt',  '');           // change to null to simulate cancel
```

## Files

- `manifest.json` — Chrome extension manifest (Manifest V3)
- `silence.js` — Content script that patches dialog APIs

## Related

Need a toggleable UI version? See [alert-silencer-ui](https://github.com/jonathan-kao/alert-silencer-ui).

## License

MIT
