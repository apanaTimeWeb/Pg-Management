# Admin Dashboard — Domain semantic theme contract

Status: staging only; no domain acceptance. B10 layout and page contain no JSX markup, class names, styles, CSS, theme state, icons or user-facing strings because the only child is unavailable. Actual consumed domain semantic token count: **0**. Next not-found behavior belongs to the unchanged host/role framework boundaries; this domain cannot claim their visual, accessibility or HTTP status acceptance. Do not import or duplicate leaf styles. No global theme modification is authorized.

## Future authorized shell contract (not currently consumed)
The domain may render a thin navigation wrapper only once server auth and the candidate are verified. Use the existing host semantic tokens already mapped in the pinned `src/app/globals.css`, not raw colors or inline theme-specific CSS. These are prospective tokens, not current B10 consumption.

| Shell use | Existing semantic class | Host CSS variable |
|---|---|---|
| Page background | `bg-page` | `--bg-page` |
| Navigation surface | `bg-card` | `--bg-card` |
| Main label | `text-primary-text` | `--text-primary` |
| Secondary label | `text-secondary` | `--text-secondary` |
| Unavailable label | `text-disabled` | `--text-disabled` |
| Divider | `border-border` | `--border` |
| Active indicator surface | `bg-primary-subtle` | `--primary-subtle` |
| Keyboard focus | `outline-border-focus` | `--border-focus` |

No live controls or hardcoded English/Hindi strings in B10. B06 role dictionaries already define `admin_dashboard` / `dashboard_overview` as Dashboard / Overview and डैशबोर्ड / अवलोकन. Future canonical host next-intl integration must supply localized accessible labels, with no direct leaf/sibling import. Until then do not emit placeholder tabs. When eligible, one secondary Overview destination is sufficient; the Overview and Executive internal views remain within the child. Use link navigation with `aria-current="page"` where appropriate, not ARIA tab roles unless the corresponding keyboard/tab-panel behavior exists. Unavailable actions must not be anchors or prefetch targets. Never use color alone for active, restricted or disabled state.

## Layout and accessibility acceptance
After approval, use compact mobile-first wrapping or scroll-contained secondary navigation, normal text labels, logical keyboard order and visible focus. Do not add a second role header, duplicate property selection, loading data cards or chart skeletons at the domain. Keep leaf spacing, data formatting, chart labels and all six scenarios in the child. Use standard Tailwind spacing; no magic sizes, raw hex/RGB, raw palette classes, opacity modifiers on semantic backgrounds, unguarded transitions/animations or hardcoded light/dark variants. Contrast must be measured against actual light/dark host tokens (WCAG 2.2 AA), not assumed from their names. Verify 320/375/425/768/1024/1440/1920 px, 200% zoom, keyboard focus, long translations and no horizontal page overflow. Measure LCP <2.5s, CLS <0.1, INP <200ms and route bundle <200KB gzip at host runtime. All runtime visual metrics remain NOT_VERIFIED.

## Leaf token separation
The existing Dashboard leaf consumes 11 token classes documented in `dashboard_overview/admin_dashboard_overview_theme_contract.md`; do not promote them to shared domain CSS. That contract and all B06–09 files remain byte-identical. B10's zero token count is a source observation, not proof of complete theme integrity or a portability score upgrade. Actual shell tab rendering, locale provider contract, theme contrast and host not-found UX remain deferred to explicitly approved integration; root quarantine prohibits adding a domain CSS/locale/helper file here.
