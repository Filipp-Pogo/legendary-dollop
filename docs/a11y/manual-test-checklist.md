# Manual Accessibility Test Checklist

Date: 2026-03-04
Scope: Tier 1 Performance website

## Test Setup
- Use latest Chrome and Safari on macOS.
- Use keyboard-only (no mouse) for keyboard scenarios.
- Test routes:
  - `/`
  - `/tennis`
  - `/golf`
  - `/apl`
  - `/locations`
  - `/recruiting`
  - `/evaluation`
  - `/evaluation/start`
  - `/summer`
  - `/academy-policy`
  - `/apply`
  - `/instagram-bracket`
  - `/accessibility`

## Keyboard-Only Checks
1. Load each page and press `Tab` once.
   - Expected: skip link appears and is visible.
2. Activate skip link (`Enter`).
   - Expected: focus jumps to main content start.
3. Continue tabbing through primary navigation links.
   - Expected: visible focus indicator on every interactive element.
4. Mobile menu checks (responsive mode):
   - Focus menu toggle, press `Enter`.
   - Expected: menu opens and focus moves inside menu.
   - Press `Escape`.
   - Expected: menu closes and focus returns to toggle.
   - Re-open menu and Tab through links.
   - Expected: focus remains within menu until closed.
5. Forms (`/evaluation`, `/apply`):
   - Submit empty form.
   - Expected: error summary appears, receives focus, links jump to invalid fields.
   - Each invalid field should expose inline error text and `aria-invalid=true`.
6. Dialog (`/tennis` coach bio):
   - Open coach bio with keyboard.
   - Expected: focus goes to close button.
   - Tab cycles inside modal.
   - `Escape` closes and focus returns to prior element.
7. Scrollable tables:
   - Focus table container on `/tennis` and `/academy-policy`.
   - Expected: region is keyboard-focusable and horizontally scrollable with keyboard.

## VoiceOver (macOS) Checks
1. Turn VoiceOver on:
   - `Command + F5`
2. Landmark navigation:
   - Use rotor (`VO + U`) and select Landmarks.
   - Expected: Header, Navigation, Main, Footer are discoverable.
3. Heading navigation:
   - Use rotor headings list.
   - Expected: page has logical heading structure and one main H1 concept.
4. Links and buttons:
   - Use rotor links/buttons lists.
   - Expected: controls have meaningful names.
5. Forms (`/evaluation`, `/apply`):
   - Navigate to each field.
   - Expected: labels are read before field purpose.
   - Trigger validation errors.
   - Expected: summary and field-level errors are announced.
6. Dialog (`/tennis` coach bio):
   - Open dialog and verify focus is announced in dialog context.
   - Close dialog and confirm focus return.

## NVDA (Windows) Checks
1. Turn NVDA on:
   - Launch NVDA application.
2. Navigate by landmarks (`D` key) and headings (`H` key).
   - Expected: logical sequence and clear structure.
3. Links and buttons (`K` and `B` keys).
   - Expected: discernible control names.
4. Forms (`/evaluation`, `/apply`):
   - Tab through fields and verify labels/errors are announced.
5. Dialog (`/tennis`):
   - Confirm keyboard operation, Escape close, and focus return.

## Reduced Motion Checks
1. Enable reduced motion in OS settings.
2. Reload `/`, `/summer`, `/tennis`.
3. Expected:
   - motion-heavy transitions are minimized.
   - no essential information requires animation to access.

## Pass/Fail Logging Template
- Route:
- Browser/AT:
- Scenario:
- Result: Pass/Fail
- Notes:
- Screenshot/video evidence path:
