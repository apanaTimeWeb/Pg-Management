# Owner Navigation — Theme contract (S19A–S19C source scope)

Original sidebar markup and classes retained, including bg-sidebar/border variables, sticky/sidebar width/mobile overlay, original gradient #1A3A5C/#2D7D9A, amber #F5A623, white/opacity classes and existing focus/hover/transition treatment. Active states preserve the original classes and inline background. Legacy theme debt not approved for new patterns. No global theme changes or visual remediation. Header and host inventory below. Contrast, accessibility, responsive and runtime token verification NOT_VERIFIED.

## S19B — Header inventory
Mobile and desktop gradient (#1A3A5C to #2D7D9A), amber #F5A623/#E09612, white/opacity, bg-card, text-primary/text-secondary, gray/dark profile palette, red logout and blue property selection classes retained. Original sticky, z-index, dropdown overlays, widths, shadow, transitions and animations remain unchanged. Shared ThemeToggle and LogoutModal styles unchanged. Global search and action controls retain original classes. No theme remediation, new stylesheet or visual/runtime qualification.

## S19C — Host and role composition
Host preserves min-h-screen flex flex-col md:flex-row and var(--bg-page); main retains flex-1 flex flex-col min-w-0; children wrapper retains flex-1 p-4 md:p-6 overflow-x-hidden overflow-y-auto and var(--text-primary). Forced-password modal and LogoutModal remain existing shared/auth UI with unchanged source. Role layout adds no DOM, CSS, tokens or wrappers beyond original providers. All prior sidebar/header styles retained. No token remediation, accessibility or visual/runtime qualification.
