# Owner PG Settings — Configuration

Status: PARTIAL — S18A sample view complete; existing property-context rules view pending S18B.

## Purpose and inventory
Sample view: ten original tabs (General Info, Room Settings, Fee Settings, Admissions, Mess / Food, Leave Settings, Visitor Settings, Complaints SLA, Notifications, House Rules). General, Fees and House Rules contain native uncontrolled inputs; seven remaining tabs render the original placeholder. No settings endpoint verified; save only calls alert('Settings Saved Successfully!').

## Component responsibility
SampleMain owns activeTab and isMobileMenuOpen; SampleHeader owns original save; SampleNavigation owns responsive tab presentation and callbacks; SampleGeneral, SampleFees, SampleRules and SamplePlaceholder own original panel markup. SampleConstants owns tab metadata; SampleTypes derives tab IDs. Sample route and legacy alias in URL config.

## Edge cases
- Tab changes unmount implemented panels; revisiting resets native default values. No shared controlled form or persistence added.
- Mobile menu closes on selection; desktop selection does not close mobile state.
- Logo uploader remains inert; notification and other placeholders remain unimplemented; original text preserved, not a delivery contract.
- OwnerSettingsMain remains a separate context-backed simulation until S18B; no merging of sample defaults with property creation defaults.

Source-only; runtime/build/backend/security/CI and full qualification excluded.
