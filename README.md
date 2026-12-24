# Park Encounters

[Open the interactive example](https://coolcode.ca/parkencounters/#year=2024&a=Elk&b=Grizzly+Bear&mode=hours)

Match two animals across Canada’s national parks. Flip between potential conflicts and staff hours to see who leads.

<!-- coolcode:guide -->
Pick Elk and Grizzly Bear in 2024. Elk had more reports, 2,020 to 976. Switch to staff hours and grizzlies led by 555. Choose a row to bring a new species into the comparison. The quiz uses pairs with reported, unequal values.
<!-- /coolcode:guide -->

## Sources and interpretation

[Parks Canada](https://open.canada.ca/data/en/dataset/743a0b4a-9e33-4b12-981a-9f9fd3dd1680) · 2010–2024 · checked 2026-12-24.

- [CSV](https://open.canada.ca/data/dataset/743a0b4a-9e33-4b12-981a-9f9fd3dd1680/resource/6b12979e-29b0-42fc-babd-d26935b4f0e8/download/pca-number-of-incidents-by-species-2010-2024.csv) · Read Total Incidents 2024 for Elk and Grizzly Bear. Expect 2,020 and 976.

- [CSV](https://open.canada.ca/data/dataset/743a0b4a-9e33-4b12-981a-9f9fd3dd1680/resource/ad0d911c-7831-4c9b-b862-93236e88ce37/download/pca-hours-of-staff-time-by-species-2010-2024.csv) · Read Total Staff Hours 2024 for the same pair. Expect 2,099 and 2,654.

The two 382-row files are joined by species label and year. Each species and year appears once even if there is no value. Rankings share positions for ties. The quiz draws from the top 15 reported values in a year.

The two CSVs use the same species labels. Hours are total staff time for each label in that year. A published zero remains zero, even for rounded hours. Blank cells have no reported figure. Only compare the recorded workload. Staffing, reporting and visitation can change. Adapted under the Open Government Licence – Canada.

## Expand or customize

1. Add a preset to `scripts/edition.json`, for example `["Another view", "a=Black+Bear&b=Elk&year=2021&mode=reports"]`. The menu comes from that file. You can also copy the fragment from any valid view. All captured values remain selectable.
2. Run `python3 scripts/import_data.py` to rebuild the JSON and CSV from the dated archive. Add `--check` to compare without writing. Use `python3 scripts/import_data.py --fetch --check` for a voluntary publisher check. The regular build and tests work offline.
3. This is a fixed, reviewed edition. Check the catalogue annually for new year columns and replacement files. Keep blanks distinct from zero. A changed download fails the hash check before writing. To publish a new edition, save new inputs under a new `archive/YYYY-MM-DD/` folder, keep the previous captures, confirm definitions and units, and review source URLs, hashes, expected fields, ranges, examples and checks before changing the edition date. Review the normalized output against independent source totals and update labels and dates in the page and guide. Earlier editions remain reproducible from Git.
4. Run the checks and inspect the built site. Playwright is only needed for browser tests.

```sh
python3 scripts/import_data.py --check
node --test tests/*.test.mjs
python3 -m unittest discover -s tests -v
python3 scripts/build.py
python3 -m pip install -r tests/browser-requirements.txt
python3 -m playwright install chromium
python3 tests/browser_smoke.py
python3 -m http.server 8000 --directory dist
```

5. Commit reviewed source, tests and data to main. A successful Pages workflow publishes `dist/` on pushes to main. Verify the public example and CSV, then reconcile the [CoolCode lifecycle](https://github.com/jsdyer/jsdyer.github.io/blob/main/docs/tool-lifecycle.md) including the catalogue, guide and edition review. This project has no scheduled collector.

## Privacy

The initial requests load public assets and shared CoolCode navigation and aggregate counting. The page computes the charts and game locally. The copied URL includes the selected view in its fragment. Guesses are kept in the tab. Following a source link opens the publisher’s site.

By Jeffrey Dyer
