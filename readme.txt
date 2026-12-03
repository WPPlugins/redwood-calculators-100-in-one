=== Redwood Calculators – 100 in One ===
Contributors: redwoodsyndicate
Tags: calculator, calculators, finance, emi, shortcode
Requires at least: 6.3
Tested up to: 7.1
Requires PHP: 7.4
Stable tag: 3.3.5
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

A library of 100 responsive calculators with individual activation, detailed outputs and shortcodes for separate pages.

== Description ==
Redwood Calculators provides 100 tools across finance, business, real estate, construction, mathematics, health, everyday use, automotive, education and conversions. Calculations run locally in the visitor’s browser. Calculator inputs are not transmitted to Redwood Syndicate. The 100 entries include specialized loan and investment variants sharing calculation methods.

Administrators can search the library, enable or disable individual calculators, and copy a unique shortcode for each tool. Place different shortcodes on separate pages, or combine multiple calculators on one page.

Example: [redwca1i_calculator id="emi"]
Multiple calculators: [redwca1i_calculators ids="emi,bmi,sip,roi"]
Currency override: [redwca1i_calculator id="emi" currency="USD"]

The EMI calculator supports loan types, reducing-balance and flat-rate methods, processing fees, extra monthly payments, total borrowing cost and a repayment schedule. Other calculators provide relevant breakdowns, projections, charts or tables according to their calculation type.

== Source code ==
All executable PHP, JavaScript and CSS source files are included in this distribution in their directly editable form. The plugin does not use a compiler, bundler, transpiler, minifier or a separate build process. No external build tools or dependencies are required. SVG logo artwork is included as editable source; the PNG menu and logo images are static assets. Code and bundled artwork are distributed under GPLv2 or later.

== Upgrade compatibility ==
The canonical shortcodes are [redwca1i_calculator id="emi"] and [redwca1i_calculators ids="emi,bmi"]. The previous documented redwood_calculator and redwood_calculators shortcodes and the old Redwood block remain available for existing content. Replace the older undocumented rwc_calc alias with redwca1i_calculator before upgrading. Existing settings are copied to the new uniquely prefixed keys; the old option values are left intact for rollback. New settings are stored only under the new prefix. The legacy option values are retained even on uninstall to avoid deleting unrelated options with the old short prefix; administrators may remove those known legacy values manually after verifying ownership and after backups.

== Installation ==
1. Upload the plugin ZIP through Plugins > Add New > Upload Plugin.
2. Activate Redwood Calculators.
3. Open Redwood Calculators and enable the calculators you want to publish.
4. Copy the required shortcode into any page or post. Repeat on other pages to publish different calculators.
5. Set the default currency under Redwood Calculators > Settings.

== Attribution ==
A public-facing “Powered by Redwood Syndicate” link is optional and disabled by default. The setting is clearly presented under Redwood Calculators > Settings. The plugin does not require a backlink or credit to function.

== Privacy ==
Calculator computations run in the visitor’s browser. The plugin does not transmit calculator inputs, include analytics trackers or contact Redwood Syndicate for licensing. It does not include payment processing.

== Important calculation notes ==
Outputs are estimates and are not professional advice. Tax, health, engineering, lending and property calculations may require jurisdiction-specific assumptions and professional review. The income-tax estimator is an illustrative estimate, not a statutory tax return calculation. Construction quantities use indicative allowances and should be checked against project specifications.

== Result sharing and layout ==
Administrators may opt in to email and WhatsApp sharing in Settings (off by default). Visitors review and confirm before opening their email application or WhatsApp with a text summary of calculated results. No message is sent automatically and the plugin does not collect recipient details. Shared text never includes promotional attribution or a Redwood link. Optional public page attribution is controlled separately. WhatsApp receives the text only after the visitor confirms and opens the service: https://www.whatsapp.com/legal/privacy-policy and https://www.whatsapp.com/legal/terms-of-service. Email is handled by the visitor’s own mail application and provider. No external scripts are loaded for sharing.
Standalone calculators attempt to center in the viewport where the theme layout permits it. Use layout="contained" in an individual shortcode to preserve its parent column. The alignment heuristic preserves recognized sidebars and multi-column layouts; use contained mode for theme-specific exceptions. Charts show comparable values or labelled sensitivity scenarios, not predictions; invalid or unchanged scenarios are omitted.

== Changelog ==
= 3.3.5 =
* Simplified administrator calculator selection input sanitization for Plugin Check compatibility; retained nonce, capability and catalog validation.

= 3.3.4 =
* Adopted a unique prefix for plugin declarations, constants, settings, assets, menus, forms, and new shortcodes and blocks.
* Preserved documented shortcode and block compatibility; added migration for existing settings.
* Documented bundled editable source and the absence of a build step.
* Removed third-party notice suppression and the future premium roadmap from the free edition.

= 3.3.3 =
* Aligned the translation text domain and package directory with the WordPress.org generated slug. Existing shortcodes, settings, and calculation logic are unchanged.

= 3.3.2 =
* Upgraded the calculator block to API version 3 and added the editor wrapper hook.
* Added a narrowly scoped HTML allowlist for block rendering and simplified selection sanitization.
* Updated WordPress compatibility metadata.

= 3.3.1 =
* Fixed the admin sidebar icon on all WordPress admin screens using a dedicated 20px asset and scoped sizing.

= 3.3.0 =
* Added automatic standalone alignment, optional branded public header, and local logo assets.
* Added result-specific visual comparisons, repayment balance charts and sensitivity charts.
* Added opt-in email and WhatsApp result sharing with explicit visitor confirmation.

= 3.2.0 =
* Redesigned calculator library, Getting Started, settings, and public calculator styling.
* Added responsive search and category/status filters, live selection counts and accessible copy controls.
* Added an informational roadmap; all 100 calculators remain free.
* Collapses the identified ExactMetrics promotional setup notice only on Redwood screens, with a restore control.

= 3.1.0 =
* Free-only release with all 100 calculator entries.
* Removed default public promotional banner; attribution remains opt-in.
* Added Getting Started screen and improved input validation and loan calculations.
* No accounts, licensing, payment, tracking or external dependencies.

= 3.0.0 =
* Prepared the free edition for WordPress.org review.
* Made public-facing attribution explicitly opt-in and off by default.
* Updated plugin metadata, documentation, privacy disclosures and installation instructions.
* Retained all 100 calculators, calculator activation controls, shortcodes and currency options.
* Added a Redwood Syndicate website link only within the plugin administration screen.

= 2.0.0 =
* Expanded the library to 100 calculators.
* Added individual enable/disable controls and shortcode copying.
* Added multi-calculator collection shortcode for multi-page publishing.
* Added currency settings and per-shortcode currency override.
* Added detailed EMI output, amortization schedule, charts, print and reset actions.
* Added Redwood navy-and-gold interface.


== Screenshots ==

1. Calculator library with 100 calculators across 10 categories.
2. EMI and Loan Amortization calculator input interface.
3. Detailed EMI calculation results and what-if analysis.
4. Loan repayment composition and outstanding principal graph.
5. Customer Acquisition Cost calculator for business planning.
6. FSI / FAR calculator for real estate and construction.
7. Calorie Deficit Planner with illustrative comparisons.