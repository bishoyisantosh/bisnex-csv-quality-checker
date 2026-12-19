# CSV Quality Checker

Spot missing fields, duplicate rows and inconsistent structure before a CSV reaches your reporting workflow.

Part of the **BISNEX** practical technology portfolio maintained on [Santosh Bishoyi's GitHub](https://github.com/bishoyisantosh). This is an AI-assisted learning project, intended to demonstrate a useful real-world workflow.

## How to use

1. Download this repository using **Code → Download ZIP**, or clone it.
2. Extract the files and open `index.html` in a modern web browser.
3. Paste a CSV or choose a local file, audit it, then export the findings. Header row is required.
4. Review the sample inputs first, then replace them with your own appropriate data.

No installation, API key, internet connection or server is needed after downloading the files.

## How it works

RFC-style quoted-field parsing with row-level validation and duplicate detection.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Responsive, accessible interface and sample data |
| `logic.js` | Core calculations and algorithms |
| `app.js` | UI, validation messages and output |
| `test.cjs` | Automated logic tests |

## Tests

Run `node test.cjs` with a modern Node.js installation. The tests cover normal cases and selected edge cases. You can also use the example input in the browser for a manual walkthrough.

## Limitations and responsible use

This checks structural quality, not whether values are factually correct. Keep sensitive datasets local and verify findings before correcting a source.

The app processes input in the browser and has no backend or tracking. It is a portfolio prototype, not a production or certified application. Review the output and confirm it is appropriate for your workflow.

## Portfolio

[Santosh Bishoyi](https://github.com/bishoyisantosh) · BISNEX (Tech · Education · Solutions)
