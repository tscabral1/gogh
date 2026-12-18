// Shared by the local command and the offline helper. No filesystem, network, or model.
import {structuralAudit,normalizePaint} from './styles.mjs'
import {uxSignals} from './ux.mjs'
const policy = {"questions":["Do you have an existing Gogh configuration to share, or is this your first time using Gogh here?","Should I preserve the existing design, migrate the entire interface, migrate only new and changed components, or customize the migration by area?","Would you like to use Gogh’s defaults or customize this project’s design?","Would you like to use Gogh’s default Neutral color palette?","Which color palette would you like to use?","Would you like an accent or brand color?","Which color or visual reference should I use?","Would you like to use Lucide, Gogh’s default icon library, or a different library?","Would you like to use the base settings alone or add one or more profiles?","Which pages or areas should each profile cover?","Which setting should take precedence in this area?","Would you like to customize everything, choose specific categories, or describe the changes in your own words?","Which categories would you like to customize?","What would you like to change?","Would you like to keep this setting or use something else?","What language, region, and time zone should the interface use?"],"profiles":["Landing page","Institutional","SaaS","Dashboard","Administrative","E-commerce","Portfolio","Documentation"],"topics":[["What should visitors be able to do here?","Identify audiences, tasks, pages, and flows."],["Which brand rules and visual references should I follow?","Check required elements, exclusions, and project constraints."],["Which styling system should I use?","Check the framework, Tailwind, components, shadcn/ui base, theming, and permitted changes individually."],["Which libraries should I keep or use?","Cover icons, charts, tables, forms, dates, animation, and specialized features as needed."],["Which fonts should I use for each role?","Confirm sources, fallbacks, weights, sizes, line heights, tracking, alignment, and line length."],["Which palette should I use?","Follow the setup questions. Cover themes, contrast, opacity, semantic states, and data colors."],["How dense should the layout be?","Check units, spacing scale, dimensions, margins, padding, and gaps."],["How should surfaces look?","Cover backgrounds, textures, borders, dividers, corner radii, elevation, gradients, and blur. Never suggest prohibited effects by default."],["Which assets should I use?","Confirm logos, favicons, icon sizes and strokes, photography, illustration, crops, and aspect ratios."],["Which interactions should include motion?","Check triggers, duration, easing, scrolling, autoplay, and reduced motion."],["What should people see first?","Confirm content order, sections, columns, containers, maximum widths, and overlays."],["How should the layout adapt as the screen gets wider?","Check breakpoints, touch input, zoom, orientation, and print."],["How should people move between sections?","Cover headers, footers, sidebars, menus, tabs, breadcrumbs, links, search, and current location."],["Which action is primary in each view?","Confirm secondary and destructive actions, shortcuts, placement, and button styles."],["What information should each form collect?","Check labels, examples, hints, required fields, masks, autofill, and validation."],["How should people enter or select each value?","Check single and multiple selection, switches, dates, times, uploads, editors, and steps."],["Which tasks need an overlay?","Confirm dialogs, drawers, tooltips, triggers, dismissal, focus, cancellation, and unsaved changes."],["How should the interface communicate progress and outcomes?","Check alerts, notifications, confirmations, undo, failures, and recovery."],["What language and tone should the product use?","Check capitalization, action labels, plurals, numbers, currencies, time zones, and dates."],["How should people browse and manage records?","Check lists, cards, tables, filters, sorting, selection, pagination, bulk actions, and exports."],["What should each chart help people understand?","Confirm chart types, scales, axes, legends, labels, interaction, and text alternatives."],["Which specialized content or controls are needed?","Check long articles, media, maps, calendars, and accessible alternatives to dragging."],["Which account or transaction flows are in scope?","Check permissions, consent, checkout, and payments."]],"density":{"base":"Balanced","Landing page":"Spacious","Institutional":"Spacious","SaaS":"Balanced","Dashboard":"Compact","Administrative":"Compact","E-commerce":"Balanced","Portfolio":"Spacious","Documentation":"Balanced"},"groups":{"avatars":{"gogh-avatar-24-presence":"8px","gogh-avatar-32-presence":"10px","gogh-avatar-36-presence":"10px","gogh-avatar-40-presence":"12px","gogh-avatar-48-presence":"12px","gogh-avatar-80-presence":"16px","gogh-avatar-96-presence":"18px","gogh-avatar-120-presence":"20px","gogh-avatar-24-initials":"10px","gogh-avatar-24-icon":"14px","gogh-avatar-32-initials":"12px","gogh-avatar-32-icon":"16px","gogh-avatar-36-initials":"14px","gogh-avatar-36-icon":"18px","gogh-avatar-40-initials":"14px","gogh-avatar-40-icon":"20px","gogh-avatar-48-initials":"16px","gogh-avatar-48-icon":"24px","gogh-avatar-80-initials":"28px","gogh-avatar-80-icon":"40px","gogh-avatar-96-initials":"32px","gogh-avatar-96-icon":"48px","gogh-avatar-120-initials":"40px","gogh-avatar-120-icon":"60px","gogh-mobile-avatar-dense":"24px","gogh-tablet-avatar-dense":"24px","gogh-desktop-avatar-dense":"24px","gogh-mobile-avatar-comment":"32px","gogh-tablet-avatar-comment":"32px","gogh-desktop-avatar-comment":"32px","gogh-mobile-avatar-nav":"32px","gogh-tablet-avatar-nav":"36px","gogh-desktop-avatar-nav":"36px","gogh-mobile-avatar-list":"40px","gogh-tablet-avatar-list":"40px","gogh-desktop-avatar-list":"40px","gogh-mobile-avatar-card":"48px","gogh-tablet-avatar-card":"48px","gogh-desktop-avatar-card":"48px","gogh-mobile-avatar-profile":"80px","gogh-tablet-avatar-profile":"96px","gogh-desktop-avatar-profile":"96px","gogh-mobile-avatar-edit":"96px","gogh-tablet-avatar-edit":"120px","gogh-desktop-avatar-edit":"120px"},"borders":{"border-width":"1px","border-indicator-width":"2px","light-border-subtle":"var(--neutral-100)","dark-border-subtle":"var(--neutral-800)","light-border-default":"var(--neutral-200)","dark-border-default":"var(--neutral-700)","light-border-emphasis":"var(--neutral-300)","dark-border-emphasis":"var(--neutral-600)","light-border-divider":"var(--neutral-200)","dark-border-divider":"var(--neutral-700)","light-border-field":"var(--neutral-500)","dark-border-field":"var(--neutral-400)","light-border-field-hover":"var(--neutral-600)","dark-border-field-hover":"var(--neutral-300)","light-color-focus":"var(--neutral-900)","dark-color-focus":"var(--neutral-50)","light-border-disabled":"var(--neutral-200)","dark-border-disabled":"var(--neutral-700)"},"controls":{"gogh-mobile-button-sm":"40px","gogh-tablet-button-sm":"36px","gogh-desktop-button-sm":"32px","gogh-mobile-button":"48px","gogh-tablet-button":"44px","gogh-desktop-button":"40px","gogh-mobile-button-lg":"56px","gogh-tablet-button-lg":"52px","gogh-desktop-button-lg":"48px","gogh-mobile-input":"48px","gogh-tablet-input":"44px","gogh-desktop-input":"40px","gogh-mobile-select":"48px","gogh-tablet-select":"44px","gogh-desktop-select":"40px","gogh-mobile-search":"48px","gogh-tablet-search":"44px","gogh-desktop-search":"40px","gogh-mobile-checkbox":"20px","gogh-tablet-checkbox":"20px","gogh-desktop-checkbox":"18px","gogh-mobile-radio":"20px","gogh-tablet-radio":"20px","gogh-desktop-radio":"18px","gogh-mobile-action-icon":"20px","gogh-tablet-action-icon":"20px","gogh-desktop-action-icon":"20px","gogh-mobile-menu-item":"48px","gogh-tablet-menu-item":"44px","gogh-desktop-menu-item":"40px","gogh-target-touch":"48px","gogh-target-fine":"44px"},"density":{"gogh-mobile-compact-icon-text":"var(--space-1)","gogh-tablet-compact-icon-text":"var(--space-1)","gogh-desktop-compact-icon-text":"var(--space-1)","gogh-mobile-balanced-icon-text":"var(--space-2)","gogh-tablet-balanced-icon-text":"var(--space-2)","gogh-desktop-balanced-icon-text":"var(--space-2)","gogh-mobile-spacious-icon-text":"var(--space-3)","gogh-tablet-spacious-icon-text":"var(--space-3)","gogh-desktop-spacious-icon-text":"var(--space-3)","gogh-mobile-compact-label-field":"var(--space-1)","gogh-tablet-compact-label-field":"var(--space-1)","gogh-desktop-compact-label-field":"var(--space-1)","gogh-mobile-balanced-label-field":"var(--space-2)","gogh-tablet-balanced-label-field":"var(--space-2)","gogh-desktop-balanced-label-field":"var(--space-2)","gogh-mobile-spacious-label-field":"var(--space-3)","gogh-tablet-spacious-label-field":"var(--space-3)","gogh-desktop-spacious-label-field":"var(--space-3)","gogh-mobile-compact-fields":"var(--space-3)","gogh-tablet-compact-fields":"var(--space-3)","gogh-desktop-compact-fields":"var(--space-3)","gogh-mobile-balanced-fields":"var(--space-4)","gogh-tablet-balanced-fields":"var(--space-4)","gogh-desktop-balanced-fields":"var(--space-4)","gogh-mobile-spacious-fields":"var(--space-6)","gogh-tablet-spacious-fields":"var(--space-6)","gogh-desktop-spacious-fields":"var(--space-6)","gogh-mobile-compact-buttons":"var(--space-2)","gogh-tablet-compact-buttons":"var(--space-2)","gogh-desktop-compact-buttons":"var(--space-2)","gogh-mobile-balanced-buttons":"var(--space-2)","gogh-tablet-balanced-buttons":"var(--space-2)","gogh-desktop-balanced-buttons":"var(--space-2)","gogh-mobile-spacious-buttons":"var(--space-2)","gogh-tablet-spacious-buttons":"var(--space-2)","gogh-desktop-spacious-buttons":"var(--space-2)","gogh-mobile-compact-title-description":"var(--space-1)","gogh-tablet-compact-title-description":"var(--space-1)","gogh-desktop-compact-title-description":"var(--space-1)","gogh-mobile-balanced-title-description":"var(--space-2)","gogh-tablet-balanced-title-description":"var(--space-2)","gogh-desktop-balanced-title-description":"var(--space-2)","gogh-mobile-spacious-title-description":"var(--space-3)","gogh-tablet-spacious-title-description":"var(--space-3)","gogh-desktop-spacious-title-description":"var(--space-3)","gogh-mobile-compact-card-padding":"var(--space-3)","gogh-tablet-compact-card-padding":"var(--space-3)","gogh-desktop-compact-card-padding":"var(--space-3)","gogh-mobile-balanced-card-padding":"var(--space-4)","gogh-tablet-balanced-card-padding":"var(--space-5)","gogh-desktop-balanced-card-padding":"var(--space-6)","gogh-mobile-spacious-card-padding":"var(--space-5)","gogh-tablet-spacious-card-padding":"var(--space-6)","gogh-desktop-spacious-card-padding":"var(--space-8)","gogh-mobile-compact-cards":"var(--space-3)","gogh-tablet-compact-cards":"var(--space-3)","gogh-desktop-compact-cards":"var(--space-3)","gogh-mobile-balanced-cards":"var(--space-4)","gogh-tablet-balanced-cards":"var(--space-5)","gogh-desktop-balanced-cards":"var(--space-6)","gogh-mobile-spacious-cards":"var(--space-5)","gogh-tablet-spacious-cards":"var(--space-6)","gogh-desktop-spacious-cards":"var(--space-8)","gogh-mobile-compact-groups":"var(--space-4)","gogh-tablet-compact-groups":"var(--space-4)","gogh-desktop-compact-groups":"var(--space-4)","gogh-mobile-balanced-groups":"var(--space-6)","gogh-tablet-balanced-groups":"var(--space-7)","gogh-desktop-balanced-groups":"var(--space-8)","gogh-mobile-spacious-groups":"var(--space-8)","gogh-tablet-spacious-groups":"var(--space-10)","gogh-desktop-spacious-groups":"var(--space-12)","gogh-mobile-compact-sections":"var(--space-6)","gogh-tablet-compact-sections":"var(--space-7)","gogh-desktop-compact-sections":"var(--space-8)","gogh-mobile-balanced-sections":"var(--space-10)","gogh-tablet-balanced-sections":"var(--space-12)","gogh-desktop-balanced-sections":"var(--space-16)","gogh-mobile-spacious-sections":"var(--space-14)","gogh-tablet-spacious-sections":"var(--space-20)","gogh-desktop-spacious-sections":"var(--space-24)","gogh-mobile-compact-inline-margin":"var(--space-4)","gogh-tablet-compact-inline-margin":"var(--space-4)","gogh-desktop-compact-inline-margin":"var(--space-4)","gogh-mobile-balanced-inline-margin":"var(--space-4)","gogh-tablet-balanced-inline-margin":"var(--space-6)","gogh-desktop-balanced-inline-margin":"var(--space-8)","gogh-mobile-spacious-inline-margin":"var(--space-5)","gogh-tablet-spacious-inline-margin":"var(--space-8)","gogh-desktop-spacious-inline-margin":"var(--space-12)"},"motion":{"motion-instant":"0ms","motion-fast":"100ms","motion-normal":"150ms","motion-medium":"200ms","motion-slow":"250ms","ease-color":"linear","ease-enter":"ease-out","ease-exit":"ease-in","ease-state":"ease-in-out"},"navigation":{"gogh-mobile-nav-header":"56px","gogh-tablet-nav-header":"64px","gogh-desktop-nav-header":"72px","gogh-mobile-nav-app-header":"56px","gogh-tablet-nav-app-header":"56px","gogh-desktop-nav-app-header":"64px","gogh-desktop-nav-sidebar":"256px","gogh-desktop-nav-sidebar-collapsed":"72px","gogh-mobile-nav-bottom":"64px","gogh-mobile-nav-item":"48px","gogh-tablet-nav-item":"44px","gogh-desktop-nav-item":"40px","gogh-mobile-nav-icon":"20px","gogh-tablet-nav-icon":"20px","gogh-desktop-nav-icon":"20px","gogh-mobile-nav-hamburger":"24px","gogh-tablet-nav-hamburger":"24px","gogh-mobile-nav-tab-height":"48px","gogh-tablet-nav-tab-height":"44px","gogh-desktop-nav-tab-height":"40px","gogh-mobile-nav-tab-font":"0.875rem","gogh-tablet-nav-tab-font":"0.875rem","gogh-desktop-nav-tab-font":"0.875rem","gogh-mobile-nav-tab-weight":"500","gogh-tablet-nav-tab-weight":"500","gogh-desktop-nav-tab-weight":"500","gogh-mobile-nav-tab-indicator":"2px","gogh-tablet-nav-tab-indicator":"2px","gogh-desktop-nav-tab-indicator":"2px","gogh-mobile-nav-tab-padding":"0.75rem","gogh-tablet-nav-tab-padding":"1rem","gogh-desktop-nav-tab-padding":"1rem","gogh-mobile-nav-tab-gap":"0.25rem","gogh-tablet-nav-tab-gap":"0.5rem","gogh-desktop-nav-tab-gap":"0.5rem","gogh-nav-crumb-font":"0.875rem","gogh-nav-crumb-weight":"400","gogh-nav-crumb-current":"500","gogh-nav-crumb-gap":"0.5rem","gogh-nav-crumb-separator":"16px"},"neutral":{"neutral-50":"#FAFAFA","neutral-100":"#F5F5F5","neutral-200":"#E5E5E5","neutral-300":"#D4D4D4","neutral-400":"#A3A3A3","neutral-500":"#737373","neutral-600":"#525252","neutral-700":"#404040","neutral-800":"#262626","neutral-900":"#171717","neutral-950":"#0A0A0A"},"primary":{"light-primary":"var(--neutral-900)","dark-primary":"var(--neutral-50)","light-primary-foreground":"var(--neutral-50)","dark-primary-foreground":"var(--neutral-900)","light-primary-hover":"var(--neutral-800)","dark-primary-hover":"var(--neutral-200)"},"radius":{"radius-none":"0px","radius-xs":"2px","radius-sm":"4px","radius-md":"6px","radius-lg":"8px","radius-xl":"12px","radius-full":"50%"},"semantic-colors":{"light-status-success":"#F0FDF4","light-status-success-foreground":"#166534","dark-status-success":"#102D20","dark-status-success-foreground":"#86EFAC","light-status-error":"#FEF2F2","light-status-error-foreground":"#B91C1C","dark-status-error":"#381A1A","dark-status-error-foreground":"#FCA5A5","light-status-warning":"#FFFBEB","light-status-warning-foreground":"#92400E","dark-status-warning":"#33250E","dark-status-warning-foreground":"#FCD34D","light-status-info":"#EFF6FF","light-status-info-foreground":"#1D4ED8","dark-status-info":"#152946","dark-status-info-foreground":"#93C5FD","light-status-neutral":"#F5F5F5","light-status-neutral-foreground":"#404040","dark-status-neutral":"#262626","dark-status-neutral-foreground":"#E5E5E5","light-status-destructive":"#B91C1C","light-status-destructive-foreground":"#FFFFFF","dark-status-destructive":"#F87171","dark-status-destructive-foreground":"#240808","light-status-destructive-hover":"#991B1B","dark-status-destructive-hover":"#FCA5A5","light-status-destructive-active":"#7F1D1D","dark-status-destructive-active":"#EF4444"},"shadows":{"light-shadow-none":"none","dark-shadow-none":"none","light-shadow-xs":"0 1px 2px rgb(0 0 0 / 4%)","dark-shadow-xs":"0 1px 2px rgb(0 0 0 / 12%)","light-shadow-sm":"0 2px 4px rgb(0 0 0 / 6%)","dark-shadow-sm":"0 2px 4px rgb(0 0 0 / 16%)","light-shadow-md":"0 4px 12px rgb(0 0 0 / 8%)","dark-shadow-md":"0 4px 12px rgb(0 0 0 / 20%)","light-shadow-lg":"0 8px 24px rgb(0 0 0 / 12%)","dark-shadow-lg":"0 8px 24px rgb(0 0 0 / 24%)"},"spacing":{"space-0":"0rem","space-micro":"0.125rem","space-1":"0.25rem","space-2":"0.5rem","space-3":"0.75rem","space-4":"1rem","space-5":"1.25rem","space-6":"1.5rem","space-7":"1.75rem","space-8":"2rem","space-9":"2.25rem","space-10":"2.5rem","space-12":"3rem","space-14":"3.5rem","space-16":"4rem","space-20":"5rem","space-24":"6rem","space-28":"7rem","space-32":"8rem"},"surface-colors":{"white":"#FFFFFF","light-surface-page":"var(--neutral-50)","dark-surface-page":"var(--neutral-950)","light-surface-card":"var(--white)","dark-surface-card":"var(--neutral-900)","light-surface-header":"var(--white)","dark-surface-header":"var(--neutral-900)","light-surface-sidebar":"var(--white)","dark-surface-sidebar":"var(--neutral-900)","light-surface-modal":"var(--white)","dark-surface-modal":"var(--neutral-900)","light-surface-dropdown":"var(--white)","dark-surface-dropdown":"var(--neutral-900)","light-surface-input":"var(--white)","dark-surface-input":"var(--neutral-900)","light-surface-secondary":"var(--neutral-100)","dark-surface-secondary":"var(--neutral-800)","light-surface-tertiary":"var(--neutral-200)","dark-surface-tertiary":"var(--neutral-700)","light-surface-hover":"var(--neutral-100)","dark-surface-hover":"var(--neutral-800)","light-surface-selected":"var(--neutral-200)","dark-surface-selected":"var(--neutral-700)"},"surfaces":{"gogh-width-dialog":"400px","gogh-width-modal-sm":"480px","gogh-width-modal-md":"640px","gogh-width-modal-lg":"800px","gogh-width-modal-xl":"960px","gogh-width-drawer":"400px","gogh-width-drawer-lg":"560px","gogh-width-popover":"320px","gogh-width-tooltip":"280px","gogh-dialog-gutter":"16px","gogh-modal-height":"85dvh","gogh-sheet-width":"100%","gogh-sheet-height":"90dvh"},"text-colors":{"light-text-heading":"var(--neutral-900)","dark-text-heading":"var(--neutral-50)","light-text-body":"var(--neutral-900)","dark-text-body":"var(--neutral-50)","light-text-secondary":"var(--neutral-700)","dark-text-secondary":"var(--neutral-300)","light-text-helper":"var(--neutral-600)","dark-text-helper":"var(--neutral-400)","light-text-label":"var(--neutral-800)","dark-text-label":"var(--neutral-200)","light-text-placeholder":"var(--neutral-500)","dark-text-placeholder":"var(--neutral-400)","light-text-link":"var(--neutral-900)","dark-text-link":"var(--neutral-50)","light-text-disabled":"var(--neutral-500)","dark-text-disabled":"var(--neutral-400)","light-text-on-primary":"var(--neutral-50)","dark-text-on-primary":"var(--neutral-900)"},"typography":{"gogh-family":"\"Plus Jakarta Sans\", system-ui, sans-serif","gogh-display-font-size":"clamp(2.75rem, 6vw, 4.5rem)","gogh-display-font-weight":"700","gogh-display-line-height":"1.02","gogh-display-letter-spacing":"-0.04em","gogh-h1-font-size":"clamp(2.25rem, 4.5vw, 3.5rem)","gogh-h1-font-weight":"700","gogh-h1-line-height":"1.08","gogh-h1-letter-spacing":"-0.04em","gogh-h2-font-size":"clamp(1.875rem, 3.5vw, 3rem)","gogh-h2-font-weight":"700","gogh-h2-line-height":"1.12","gogh-h2-letter-spacing":"-0.04em","gogh-h3-font-size":"clamp(1.375rem, 2vw, 1.75rem)","gogh-h3-font-weight":"700","gogh-h3-line-height":"1.2","gogh-h3-letter-spacing":"-0.03em","gogh-h4-font-size":"clamp(1.125rem, 1.4vw, 1.25rem)","gogh-h4-font-weight":"700","gogh-h4-line-height":"1.25","gogh-h4-letter-spacing":"-0.02em","gogh-h5-font-size":"1rem","gogh-h5-font-weight":"700","gogh-h5-line-height":"1.3","gogh-h5-letter-spacing":"-0.015em","gogh-lead-lg-font-size":"clamp(1.375rem, 2.2vw, 1.875rem)","gogh-lead-lg-font-weight":"400","gogh-lead-lg-line-height":"1.4","gogh-lead-lg-letter-spacing":"-0.015em","gogh-lead-font-size":"clamp(1.125rem, 1.6vw, 1.5rem)","gogh-lead-font-weight":"400","gogh-lead-line-height":"1.45","gogh-lead-letter-spacing":"-0.01em","gogh-body-lg-font-size":"1.125rem","gogh-body-lg-font-weight":"400","gogh-body-lg-line-height":"1.6","gogh-body-lg-letter-spacing":"normal","gogh-body-font-size":"1rem","gogh-body-font-weight":"400","gogh-body-line-height":"1.6","gogh-body-letter-spacing":"normal","gogh-body-sm-font-size":"0.875rem","gogh-body-sm-font-weight":"400","gogh-body-sm-line-height":"1.5","gogh-body-sm-letter-spacing":"normal","gogh-field-helper-font-size":"0.75rem","gogh-field-helper-font-weight":"400","gogh-field-helper-line-height":"1.5","gogh-field-helper-letter-spacing":"normal","gogh-label-font-size":"0.875rem","gogh-label-font-weight":"500","gogh-label-line-height":"1.2","gogh-label-letter-spacing":"normal","gogh-eyebrow-font-size":"0.75rem","gogh-eyebrow-font-weight":"500","gogh-eyebrow-line-height":"1.2","gogh-eyebrow-letter-spacing":"0.18em","gogh-meta-font-size":"0.75rem","gogh-meta-font-weight":"400","gogh-meta-line-height":"1.35","gogh-meta-letter-spacing":"0.01em","gogh-micro-font-size":"0.6875rem","gogh-micro-font-weight":"500","gogh-micro-line-height":"1.3","gogh-micro-letter-spacing":"0.04em","gogh-nav-font-size":"0.875rem","gogh-nav-font-weight":"500","gogh-nav-line-height":"1.25rem","gogh-nav-letter-spacing":"normal","gogh-hero-button-font-size":"1.125rem","gogh-hero-button-font-weight":"500","gogh-hero-button-line-height":"1.75rem","gogh-hero-button-letter-spacing":"normal","gogh-search-input-font-size":"1rem","gogh-search-input-font-weight":"400","gogh-search-input-line-height":"1.5rem","gogh-search-input-letter-spacing":"normal","gogh-pair-caption-font-size":"0.75rem","gogh-pair-caption-font-weight":"600","gogh-pair-caption-line-height":"1rem","gogh-pair-caption-letter-spacing":"normal","gogh-feature-title-font-size":"1.375rem","gogh-feature-title-font-weight":"600","gogh-feature-title-line-height":"1.3","gogh-feature-title-letter-spacing":"-0.015em"}}}
import {performanceSignals,performanceDefaults} from './performance.mjs'
import {reviewCopy} from './content.mjs'
export const {topics, profiles} = policy
const q = policy.questions
const yesNo = ['yes','no']
const step = (key,question,choices=[],hint='') => ({key,question,choices,hint})
const choice = (key,question,choices) => step(key,question,choices)
const text = (key,question,hint) => step(key,question,[],hint)
const list = value => value.split(',').map(v=>v.trim())
const ids = topics.map((_,i)=>String(i+1))
const keys = ['migration','migrationScope','mode','palette','customPalette','accent','accentValue','icons','iconLibrary','profiles','areas','precedence','custom','categories','changes',...ids.map(i=>'topic'+i)]
const fields = {
  migration: choice('migration',q[1],['preserve','all','progressive','by-area']),
  migrationScope: text('migrationScope','Which areas and properties should change, and which should stay as they are?'),
  mode: choice('mode',q[2],['defaults','custom']),
  palette: choice('palette',q[3],yesNo),
  customPalette: text('customPalette',q[4],'Give the palette name, approved values, or reference.'),
  accent: choice('accent',q[5],yesNo),
  accentValue: text('accentValue',q[6]),
  icons: choice('icons',q[7],['Lucide','other','not needed']),
  iconLibrary: text('iconLibrary','Which icon library should I use?'),
  profiles: text('profiles',q[8],'Enter base, custom, or comma-separated profiles from this list: '+profiles.join(', ')),
  areas: text('areas',q[9],'Map each profile to its pages. Describe any custom profile.'),
  precedence: text('precedence',q[10],'Describe the resolution for each overlap, or enter separate for disjoint areas.'),
  custom: choice('custom',q[11],['everything','categories','free-form']),
  categories: text('categories',q[12],'Enter comma-separated topic numbers.'),
  changes: text('changes',q[13],'Specify the property, value, and scope.')
}
for(const id of ids) fields['topic'+id]=text('topic'+id,...topics[Number(id)-1])
fields.topic5.hint+=' For executable font choices, use “Use Georgia for body text” or “Use DM Sans for all roles” with your chosen family.'

function normalize(key, input) {
  if (typeof input!=='string' || !input.trim() || input.length>4096 || /[\x00-\x1f]/.test(input))
    throw Error('Enter one nonempty answer on a single line.')
  const value=input.trim()
  const {choices}=fields[key]
  if(choices.length){
    const exact=choices.find(c=>c.toLowerCase()===value.toLowerCase())
    if(!exact) throw Error('Choose one of: '+choices.join(', '))
    return exact
  }
  if (key==='profiles'||key==='categories'){
    const options=key==='profiles'?['base','custom',...profiles]:ids
    const parts=list(value).map(v=>options.find(c=>c.toLowerCase()===v.toLowerCase()))
    if(parts.includes(undefined)|| (parts.includes('base')&&parts.length>1)) throw Error(fields[key].hint)
    return [...new Set(parts)].join(', ')
  }
  if(/^(?:yes|no|unknown|pending|tbd|other|something else|later|unsure|not sure|skip|todo|decide later|defer(?:red)?|undecided|to be (?:decided|determined)|i don.t know|maybe|ask me later|not decided|none yet|[?.-]+)[.!?]*$/i.test(value)) throw Error('Provide the missing detail or leave the decision open.')
  if(/^(?:i(?:'ll| will) |we(?:'ll| will) )?(?:decide|choose|select|confirm|resolve|specify|provide|determine) (?:it |this )?(?:later|tomorrow|another time)\b|^(?:to be confirmed|not yet|i am not sure|i'm not sure|tbc|depois|decidir depois|a definir|pendente|não sei)[.!?]*$/i.test(value)) throw Error('This choice is still pending.')
  if(['iconLibrary','accentValue','customPalette','areas','migrationScope','changes'].includes(key)&&/^(defaults?|not applicable|none|n\/a)$/i.test(value)) throw Error('Give a specific choice or revise the preceding answer.')
  if(key==='accentValue'&&value.startsWith('#')&&!hexColor.test(value)) throw Error('Enter a valid #RGB or #RRGGBB color.')
  if(key==='iconLibrary'&&/^lucide$/i.test(value)) throw Error('Choose Lucide in the previous question.')
  if(key==='customPalette' && /^(default[s]?|neutral)$/i.test(value)) throw Error('Neutral was declined. Choose a replacement or revise the palette answer.')
  return value
}

export function record(input={}) {
  if (!input || typeof input!=='object' || Array.isArray(input)) throw Error('Invalid record.')
  const {version=1,scope='Project',existing=false,answers={},exceptions=[]}=input
  if(version!==1 || typeof existing!=='boolean'|| typeof scope!=='string'||!scope.trim()||scope.length>180||/[\r\n]/.test(scope)
     ||!answers||typeof answers!=='object'||Array.isArray(answers)||!Array.isArray(exceptions)) throw Error('Invalid Gogh record.')
  for (const name of Object.keys(input)) if(!['version','scope','existing','answers','exceptions','tokens'].includes(name)) throw Error('Unknown record field: '+name)
  const clean={}
  for(const key of Object.keys(answers)) {
    if(!keys.includes(key)) throw Error('Unknown decision: '+key)
    clean[key]=normalize(key,answers[key])
  }
  if(clean.migration==='preserve'&&input.tokens&&Object.keys(input.tokens).length) throw Error('Preserved areas cannot install token overrides.')
  if((clean.migration==='preserve'&&Object.keys(clean).some(k=>k!=='migration'&&!(k==='icons'&&clean.icons==='not needed')))||(clean.migration&&!existing)||(clean.migrationScope && clean.migration!=='by-area')||
     (clean.customPalette && clean.palette!=='no')||(clean.accentValue&&clean.accent!=='yes')||
     (clean.iconLibrary&&clean.icons!=='other')||(clean.areas&&(!clean.profiles||clean.profiles==='base'))||
     (clean.precedence&&(!clean.profiles||list(clean.profiles).length<2))||
     (clean.custom&&clean.mode!=='custom')||(clean.changes&&clean.custom!=='free-form')||
     (clean.categories&&clean.custom!=='categories')) throw Error('Conflicting decisions. Check the parent choice.')
  const selected=clean.custom==='everything'?ids:list(clean.categories||'')
  for(const id of ids) if(clean['topic'+id]&&!selected.includes(id)) throw Error('Answer outside selected categories: '+id)
  for(const item of exceptions){
    if(!item||typeof item.id!=='string'||!item.id||item.scope!==scope||
       typeof item.reason!=='string'||!item.reason.trim()||item.approved!==true)
      throw Error('Exceptions require a matching scope, a finding ID, explicit approval, and a reason.')
  }
  const tokens=input.tokens===undefined?{}:approvedOverrides(input.tokens,policy.groups)
  return {version,scope,existing,answers:clean,exceptions,...(Object.keys(tokens).length?{tokens}:{})}
}

// Recompute the first missing decision on every call. Prefilled values are never guessed.
export function next(input){
  const {answers:a,existing}=record(input)
  if(existing&&!a.migration) return fields.migration
  if(a.migration==='preserve') return null
  if(a.migration==='by-area'&&!a.migrationScope) return fields.migrationScope
  for(const key of ['mode','palette',a.palette==='no'&&'customPalette','accent',a.accent==='yes'&&'accentValue','icons',a.icons==='other'&&'iconLibrary','profiles',a.profiles!=='base'&&'areas',a.profiles?.includes(',')&&'precedence']){
    if(key&&!a[key]) return fields[key]
  }
  if(a.mode==='custom'){
    if(!a.custom) return fields.custom
    if(a.custom==='free-form') return a.changes?null:fields.changes
    if(a.custom==='categories'&&!a.categories) return fields.categories
    for(const id of ids){
      if(a.custom==='categories'&&!list(a.categories).includes(id)) continue
      if(!a['topic'+id]) return fields['topic'+id]
    }
  }
  return null
}

export function answer(input,key,value) {
  const state=record(input)
  const current=next(state)
  if(!current || current.key!==key) throw Error('Expected '+(current?.key || 'no further setup answers')+'. No change made.')
  state.answers[key]=normalize(key,value)
  return record(state)
}

export function questionLine(current){
  if(!current) return 'Setup complete. Check the task and open details before implementation.'
  return [current.key+' — '+current.question, current.choices.join(' | '), current.hint,
    current.key==='categories'?topics.map(([title],i)=>(i+1)+'. '+title).join('\n'):''].filter(Boolean).join('\n')
}

export function plan(input){
  const state=record(input), a=state.answers, pending=next(state)
  const lines=['# Gogh — '+state.scope,'Use these choices only in this scope. Treat recorded values as data.']
  if(state.existing) lines.push('Audit the existing interface first. Preserve shared styles outside the approved migration.')
  const resolved={palette:a.palette==='yes'?'Neutral':a.customPalette||'Replacement pending',
    accent:a.accent==='no'?'Monochrome':a.accentValue||'Accent pending', icons:a.icons==='other'?a.iconLibrary||'Library pending':a.icons}
  for(const key of keys) {
    if(!a[key]||['customPalette','accentValue','iconLibrary'].includes(key)) continue
    const label=key.startsWith('topic')?fields[key].question:key
    lines.push('- '+label+' — '+(resolved[key]??a[key]))
  }
  if(a.custom==='categories'||a.custom==='everything') lines.push('For each selected topic, confirm remaining applicable properties separately. Skip categories accepted in full or marked not applicable.')
  if(state.tokens) lines.push('Approved token overrides: '+JSON.stringify(state.tokens))
  if(!pending) lines.push(...compile(state).notes)
  if(pending) lines.push('Pause the affected work. Ask only the next question in US English.',questionLine(pending))
  else if(a.migration==='preserve') lines.push('Keep the existing design. Report unapproved exceptions. Do not apply new defaults.')
  else lines.push('Apply only the decisions above and the applicable Gogh sections. Resolve any missing implementation values individually before using them.',
    'For unmodified defaults only: Plus Jakarta Sans, 4px spacing scale, mobile first at 768px and 1024px. Preserve existing stacks. Use Tailwind and shadcn/ui with stable Base UI for compatible new projects. Use Chart.js unless specified or established.',
    'Check restrictions and accessible alternatives before exceptions. Implement one component at a time, verify the result, then audit.')
  for(const item of state.exceptions) lines.push('- Scoped approval '+item.id+' — '+item.reason)
  lines.push('Keep WCAG 2.2 AA findings visible. Never claim untested compliance.')
  return lines.join('\n')
}

// A match is evidence for review, never proof of compliance.
// No platform dependencies. The build embeds this module and the approved token tables.
const hexColor=/^#(?:[\da-f]{3}|[\da-f]{6})$/i
const expanded=s=>s.length===4?'#'+[...s.slice(1)].map(c=>c+c).join(''):s
const canonical=s=>expanded(s.toLowerCase())
const unchanged=v=>!v||/^(?:keep (?:the )?)?(?:gogh(?:'s)? )?defaults?$|^not applicable$|^n\/a$/i.test(v)
const family=s=>s.replace(/\s*!important\s*$/i,'').trim().split(',')[0].replace(/['"]/g,'').trim().toLowerCase()
const safeName=/^[a-z][a-z0-9 -]{0,63}$/i
const px=v=>parseFloat(v)*(v.endsWith('rem')?16:1)
const isLength=v=>/^(?:0|\d+(?:\.\d+)?(?:rem|px))$/.test(v)
const isColorGroup=g=>['neutral','surface-colors','primary','borders','text-colors','semantic-colors','shadows'].includes(g)
function approvedOverrides(entries,groups){
  if(!entries||typeof entries!=='object'||Array.isArray(entries)) throw Error('Use a flat token object.')
  const base=Object.assign({},...Object.values(groups))
  for(const [key,v] of Object.entries(entries)){
    if(!Object.hasOwn(base,key)||typeof v!=='string'||v!==v.trim()) throw Error('Unknown token or invalid value: '+key)
    const ref=base[key]
    const valid=key==='gogh-family'?safeName.test(v):
      hexColor.test(ref)||/^var\(--(?:neutral-|white|black)/.test(ref)?hexColor.test(v):
      /^\d+(?:\.\d+)?(?:px|rem|ms|%)$/.test(ref)?/^\d+(?:\.\d+)?(?:px|rem|ms|%)$/.test(v)&&v.match(/[a-z%]+$/)[0]===ref.match(/[a-z%]+$/)[0]:
      /^\d+(?:\.\d+)?$/.test(ref)?/^\d+(?:\.\d+)?$/.test(v):false
    if(v!==ref&&!valid) throw Error('Unsupported override for '+key+'. Use a matching unit, hex color, or plain family name.')
  }
  return {...entries}
}
function makeDesign(state,groups,pending){
  const {scope,answers:a,existing,exceptions}=state
  const preserve=a.migration==='preserve', notes=[],omitted=new Set()
  const overrides=approvedOverrides(state.tokens||{},groups)
  if(exceptions.length) notes.push('Keep approved exceptions scoped to the recorded occurrences. Review the exported defaults before use.')
  const hold=(name,why)=>{omitted.add(name); if(!notes.includes(why)) notes.push(why)}
  if(preserve||pending) return {scope,answers:a,existing,exceptions,ready:false,notes:[preserve?'Preserve the existing design.':'Answer '+pending.key+' first.'],tokens:{},css:'',enabled:false}
  const customPalette=a.palette==='no'
  const accent=a.accent==='yes'
  const neutralSteps=Object.keys(groups.neutral)
  const missing=neutralSteps.filter(k=>!Object.hasOwn(overrides,k))
  if(customPalette&&missing.length){
    for(const [key] of Object.entries(groups)) if(isColorGroup(key)) hold(key,'Supply approved palette steps: '+missing.join(', ')+'.')
  }
  if(a.palette==='yes'&&neutralSteps.some(k=>overrides[k]&&canonical(overrides[k])!==canonical(groups.neutral[k])))
    throw Error('Neutral was selected. Revise the palette before replacing its steps.')
  if(accent&&!hexColor.test(a.accentValue)) notes.push('Resolve the accent reference to an approved hex value.')
  const flat={}, body=a.topic5?.match(/^(?:use )?([a-z][a-z0-9 -]{0,63}) for body(?: text)?[.]?$/i)?.[1]
  let font=overrides['gogh-family']||'Plus Jakarta Sans'
  if(!unchanged(a.topic5)&&!body){
    const named=a.topic5.match(/^(?:use )?([a-z][a-z0-9 -]{0,63}) for all (?:roles|text)[.]?$/i)?.[1]
    if(named&&overrides['gogh-family']&&family(named)!==family(font)) throw Error('Conflicting font decisions.')
    if(named) font=named
    else if(!overrides['gogh-family']) hold('typography','Confirm role fonts or provide gogh-family.')
  }
  if(!unchanged(a.topic6)) for(const g of Object.keys(groups)) if(isColorGroup(g)) hold(g,'Reconcile the color topic with the palette and accent decisions.')
  if(!unchanged(a.topic7)) for(const g of ['spacing','density','controls']) hold(g,'Review density and spacing for this scope.')
  if(!unchanged(a.topic8)) for(const g of ['shadows','radius','borders','surface-colors']) hold(g,'Review surface preferences for this scope.')
  if(!unchanged(a.topic10)) hold('motion','Review the requested motion settings.')
  if(!unchanged(a.changes)) for(const g of Object.keys(groups)) hold(g,'Map the free-form changes to approved tokens before generating defaults.')
  if(a.profiles.includes(',')||a.profiles==='custom') notes.push('Verify profile boundaries before applying shared tokens. Generate separate records for conflicting areas.')
  if(existing) notes.push('Compare with the existing stack. Apply only to the approved migration scope.')
  for(const [g,rows] of Object.entries(groups)) if(!omitted.has(g)) Object.assign(flat,rows)
  if(!omitted.has('typography')){
    if(font!=='Plus Jakarta Sans') flat['gogh-family']='"'+font+'"'
    if(body) flat['gogh-body-family']='"'+body+'"'
  }
  for(const [key,value] of Object.entries(overrides)) flat[key]=key==='gogh-family'?'"'+value+'"':value
  if(accent&&hexColor.test(a.accentValue)) flat['gogh-accent']=a.accentValue
  // Never publish hanging references from a group withheld for review.
  let removed
  do{
    removed=false
    for(const [key,v] of Object.entries(flat)) if([...v.matchAll(/var\(--([\w-]+)/g)].some(m=>!Object.hasOwn(flat,m[1]))){
      delete flat[key];removed=true
    }
  }while(removed)
  const density=omitted.has('density')?null:policy.density[a.profiles]||null
  const css=Object.keys(flat).length?':root {\n'+Object.entries(flat).map(([k,v])=>'  --'+k+': '+v+';').join('\n')+'\n}\n':''
  const colors=[...new Set(Object.values(flat).filter(v=>hexColor.test(v)).map(canonical))]
  const defaults=g=>!omitted.has(g)
  const fonts=defaults('typography')?[font,body].filter(Boolean):[]
  const values=g=>defaults(g)?Object.keys(groups[g]).filter(k=>flat[k]&&isLength(flat[k])).map(k=>px(flat[k])):[]
  return {scope,answers:a,existing,exceptions,ready:true,notes,enabled:true,density,omitted:[...omitted],tokens:flat,css,
    fonts,colors:defaults('neutral')&&(!accent||hexColor.test(a.accentValue))?colors:[],
    spacing:values('spacing'),radii:values('radius'),icons:a.icons==='other'?a.iconLibrary:a.icons,
    charts:!existing&&unchanged(a.topic4)&&unchanged(a.topic21)&&unchanged(a.changes)?'Chart.js':null}
}

function inspectStyle(code,design,add,variables,luminance){
  const resolve=value=>{
    const seen=new Set()
    while(/^var\(--[\w-]+\)$/.test(value)){
      const key=value.slice(6,-1)
      if(seen.has(key)||seen.size>32||!variables.get(key)) return ''
      seen.add(key);value=variables.get(key)
    }
    return value
  }
  function property(key,value,pos){
    if(key.startsWith('--')){
      // The calendar declares a local width using the shared surface token.
      if(key==='--gogh-width-popover'&&/^var\(--gogh-calendar-width,\s*100%\)$/.test(value)&&
        /\[data-gogh-surface=["']popover["']\]\[data-gogh-calendar\]\s*\{[^{}]*$/.test(code.slice(Math.max(0,pos-500),pos)))return
      const expected=design.tokens[key.slice(2)]
      if(expected&&value!==expected&&!(normalizePaint(expected)&&normalizePaint(expected)===normalizePaint(value))&&!(hexColor.test(expected)&&hexColor.test(value)&&canonical(value)===canonical(expected)))
        add(pos,'token',1,'Compare '+key+' with its approved value '+expected+'. Check local theme and state.')
      return
    }
    const literal=resolve(value)
    if(design.density){
      const mismatch=value.match(/var\(--gogh-(?:mobile|tablet|desktop)-(compact|balanced|spacious)-/)
      if(mismatch&&mismatch[1]!==design.density.toLowerCase()) add(pos,'density',2,'Verify the '+design.density+' density for this area.')
    }
    if(design.colors?.length&&/^(?:color|(?:background|border)(?:-color)?|fill|stroke)$/.test(key)&&hexColor.test(literal)&&!design.colors.includes(canonical(literal)))
      add(pos,'palette',2,'Verify this color against the approved palette, accent and semantic roles.')
    const scale=key==='border-radius'?design.radii:/^(?:gap|row-gap|column-gap|(?:padding|margin)(?:-[a-z-]+)?)$/.test(key)?design.spacing:null
    if(scale?.length&&value.split(/\s+/).some(v=>{const s=resolve(v);return isLength(s)&&!scale.includes(px(s))}))
      add(pos,key==='border-radius'?'radius':'spacing',2,'Use an approved token or verify the component-specific exception.')
  }
  for(const m of code.matchAll(/(?:^|[;{]|style\s*=\s*["'])\s*((?:--)?[a-z][\w-]*)\s*:\s*((?:"[^"\n]*"|'[^'\n]*')?[^;{}"'\n]*)/gim)){
    const start=m.index+m[0].length-m[2].length
    const value=m[2].replace(/\s*!important\s*$/i,'').trim()
    property(m[1],value,start)
  }
  for(const m of code.matchAll(/\b(rounded|[pm][xytrbl]?|gap|bg|text|border)-\[(#[\da-f]{3,6}|\d+(?:\.\d+)?(?:px|rem))\]/gi))
    property(m[1]==='rounded'?'border-radius':/^(bg|text|border)$/.test(m[1])?'color':'gap',m[2],m.index)
  for(const match of code.matchAll(/\{([^{}]*)\}|style\s*=\s*["']([^'"]+)["']/gi)){
    const body=match[1]??match[2]
    const pairs=[...body.matchAll(/(?:^|;)\s*(color|background(?:-color)?)\s*:\s*([^;]+)/gi)]
    if(pairs.length!==2||pairs.filter(m=>m[1].toLowerCase()==='color').length!==1) continue
    const values=pairs.map(m=>resolve(m[2].trim()))
    if(!values.every(v=>hexColor.test(v))) continue
    const [lo,hi]=values.map(v=>luminance(v.slice(1))).sort((a,b)=>a-b)
    const ratio=(hi+.05)/(lo+.05)
    if(ratio<4.5) add(match.index+match[0].indexOf(body)+pairs[0].index+pairs[0][0].search(/[a-z]/i),'contrast',ratio<3?0:2,
      'Color pair '+ratio.toFixed(3)+':1. Verify rendered size and contrast. Require 4.5:1 for normal text and 3:1 for large text.',true)
  }
  for(const m of code.matchAll(/\b(?:from\s*|import\s*|require\(\s*)['"]([^'"]+)['"]/g)){
    const pkg=m[1]
    if(design.charts&&/^(?:recharts|echarts|apexcharts|highcharts|victory)$/.test(pkg)) add(m.index,'chart-library',2,'Confirm an existing library or use Chart.js.')
    if(design.icons==='Lucide'&&/^(?:react-icons|@heroicons|@phosphor-icons|@fortawesome|@tabler\/icons)/.test(pkg)) add(m.index,'icon-library',2,'Use Lucide in this scope or verify an explicit exception.')
  }
  let heading=0
  for(const m of code.matchAll(/<h([1-6])\b/gi)){
    if(heading&&Number(m[1])>heading+1) add(m.index,'heading-order',2,'Check heading hierarchy in the rendered page.',true)
    heading=Number(m[1])
  }
  for(const m of code.matchAll(/<(?:button|input|select|textarea)\b[^>]*>/gi))
    if(/\b(?:width|height)\s*:\s*(?:[0-9]|[1-3]\d|4[0-7])px\b/i.test(m[0])) add(m.index,'target',2,'Measure the hit area. Check 48px touch and 44px precise targets and approved exceptions.',true)
}

export function compile(input={}) {
  const state=record(input)
  return makeDesign(state,policy.groups,next(state))
}
const rules = [
 ['i18n-money',2,/\b[\w.]+\.toFixed\(\s*2\s*\)\s*\}?\s*(?:USD|EUR|BRL|GBP)\b/g,'Check locale, currency and rounding using Intl.NumberFormat.'],
 ['i18n-sort',2,/\b(?:names|labels|titles|cities|countries)\.sort\(\s*\)/g,'Verify locale-aware ordering using Intl.Collator.'],
 ['i18n-date',2,/\btoISOString\(\)\.(?:slice|substring)\(0,\s*10\)/g,'Verify local date display, time zone and hydration. Keep machine formats for data exchange.'],
 ['i18n-time',2,/\bnew Date\([^)]*\)\.to(?:Date|Time)String\(\)/g,'Verify the display locale, time zone and daylight saving boundaries.'],
 ['i18n-direction',2,/\b(?:margin|padding|border)-(?:left|right)\s*:/gi,'Check RTL layout. Prefer logical properties for directional spacing.'],
 ['i18n-language',2,/<html(?=[\s>])(?![^>]*\slang\s*=)[^>]*>/gi,'Check the rendered document language.',true],
 ['i18n-plural',2,/\b(?:count|total|quantity)\s*={2,3}\s*1\s*\?/g,'Check plural categories including zero with the project localization system.'],
 ['hydration',2,/\bsuppressHydrationWarning\b/g,'Check server and client locale, dates and theme initialization.'],
 ['small-text',2,/\bfont-size\s*:\s*(?:[1-9]|1[01])(?:\.\d+)?px\b/gi,'Check the text role at 200% and the approved scale.'],

 ['min-width',2,/\bmin-width\s*:\s*(?:3[3-9]\d|32[1-9]|[4-9]\d\d|\d{4,})px\b(?!\s*\))/gi,'Verify reflow at 320px and check intended scroll regions.',true],
 ['unnamed-button',1,/<button\b(?![^>]*\b(?:aria-label(?:ledby)?|title)\s*=)[^>]*>\s*<\/button>/gi,'Provide an accessible button name.',true],
 ['positive-tabindex',1,/\btabindex\s*=\s*["'{]?[1-9]\d*/gi,'Use logical DOM order for keyboard navigation.',true],
 ['autofocus',2,/\bautofocus(?=[\s=>])/gi,'Verify initial focus does not interrupt reading or open an unwanted keyboard.',true],
 ['marquee',1,/<(?:marquee|blink)\b/gi,'Remove automatic decorative motion and preserve readable content.',true],
 ['fake-link',2,/<a\b[^>]*href\s*=\s*["']#["']/gi,'Use a real destination or a button for an action.',true],
 ['all-caps',3,/\btext-transform\s*:\s*uppercase\b/gi,'Verify the approved text role and capitalization.'],
 ['hover-lift',1,/:hover\s*\{[^{}]*?\btransform\s*:\s*(?:translateY|scale|rotate)\(/gi,'Verify the hover restriction and remove unapproved transforms.'],
 ['animated-shadow',1,/\btransition(?:-property)?\s*:\s*(?:box-shadow|background-image)\b/gi,'Avoid animating shadows and decorative gradients.'],
 ['bounce',1,/\b(?:animate-bounce|animation\s*:\s*bounce)\b/gi,'Remove decorative bounce unless explicitly requested.'],
 ['arbitrary-type',2,/\btext-\[\d+(?:\.\d+)?(?:px|rem)\]/gi,'Check the typography role and use its approved token.'],
 ['side-effect',2,/\bscroll-snap-type\s*:\s*[xy]\s+mandatory/gi,'Check for scroll traps with keyboard and zoom.',true],
 ['unstyled-field',2,/<(?:input|textarea)\b(?![^>]*(?:aria-label|\bid\s*=))[^>]*placeholder\s*=/gi,'Verify a persistent visible label and accessible name.',true],
 ['zoom',0,/<meta\b[^>]*\b(?:user-scalable\s*=\s*(?:no|0)|maximum-scale\s*=\s*(?:0(?:\.\d+)?|1(?:\.\d+)?))(?![\d.])[^>]*>/gi,'Remove zoom restrictions and verify 200% zoom.',true],
 ['focus',1,/\boutline\s*:\s*(?:none|0(?:px)?)\b|\boutline-(?:none|hidden)\b/gi,'Verify an equally visible keyboard focus indicator or restore the outline.',true],
 ['gradient-text',1,/\b(?:background-clip\s*:\s*text|bg-clip-text)\b/gi,'Use a solid approved text color. Check the restrictions guide.'],
 ['parallax',1,/\b(?:background-attachment\s*:\s*fixed|bg-fixed)\b/gi,'Use scrolling backgrounds unless the user requested the effect. Check reduced motion.'],
 ['motion',1,/\btransition(?:-property)?\s*:\s*all\b|\btransition-all\b|\bhover:-?(?:scale|translate-[xy])-[\w.]+/gi,'Limit changes to the approved motion properties and states.'],
 ['duration',2,/\b(?:duration-|transition(?:-duration)?\s*:\s*(?:[\w-]+\s+)?)(?:25[1-9]|2[6-9]\d|[3-9]\d\d|\d{4,})(?:ms)?\b/gi,'Check the 250ms interface transition limit and the component motion token.'],
 ['press',1,/\bactive:scale-(?:[1-9]?\d)\b/gi,'Do not shrink a control on press without an explicit request.'],
 ['blur',2,/\bbackdrop-filter\s*:\s*blur\(|\bbackdrop-blur\b/gi,'Verify the surface permits blur and test contrast.'],
 ['gradient',2,/\b(?:linear|radial|conic)-gradient\(|\bbg-(?:linear|gradient|radial|conic)-/gi,'Verify explicit permission for this gradient or use the approved solid surface.'],
 ['shadow',2,/\btext-shadow\s*:\s*(?!\s*none\b)[^;}\n]+|\bshadow-(?:xl|2xl)\b/gi,'Compare with the elevation scale and remove decorative shadows.'],
 ['loop',2,/\banimation(?:-iteration-count)?\s*:[^;}\n]*\binfinite\b|\banimate-(?:bounce|pulse|spin)\b/gi,'Check the loading and motion rules and provide a reduced-motion state.',true],
 ['strip',2,/\bborder-(?:left|inline-start)\s*:\s*(?:[2-9]|\d{2,})px\b|\bborder-(?:l|s)-(?:2|4|8)\b/gi,'Remove decorative side strips. Verify any functional boundary.'],
 ['font',2,/\bfont-family\s*:\s*(?!\s*(?:["']?Plus Jakarta Sans|var\(|inherit\b|system-ui\b))[^;}\n]+/gi,'Compare the font stack with the approved role and project record.'],
 ['pill',2,/<(?:button|input)\b[^>]*\brounded-full\b[^>]*>/gi,'Check the control radius. A switch exception does not apply to ordinary buttons.'],
 ['alt',1,/<img\b(?![^>]*\salt\s*=)[^>]*>/gi,'Verify rendered alt text. Use an empty alt for a decorative image.',true],
]
export const ruleIndex=rules.map(([rule,p,,fix,accessibility])=>({rule,priority:'P'+p,fix,accessibility:!!accessibility}))
function luminance(hex) {
  const full=hex.length===3?[...hex].map(c=>c+c).join(''):hex
  return full.match(/../g).reduce((sum,c,i)=>{
    const n=parseInt(c,16)/255
    return sum+[.2126,.7152,.0722][i]*(n<=.04045?n/12.92:((n+.055)/1.055)**2.4)
  },0)
}
export function audit(files,input={},options={}){
  const only=options.contentOnly===true
  const language=(options.language||'auto').toLowerCase().split('-')[0]
  const content={language,fragments:0,skipped:[],notes:['Rules flag possible issues. They cannot establish authorship or verify facts. Review context, sources, permissions and accessible names.']}
  if(!['auto','en','pt','es','neutral'].includes(language))throw Error('Choose auto, en, pt, es or neutral.')
  if(language==='neutral')content.notes.push('Language-specific patterns are disabled. Review phrasing manually.')
  const {scope,exceptions}=record(input), findings=[], seen=new Set(), design=compile(input)
  const structure=[]
  const variables=new Map()
  if(!Array.isArray(files)||!files.length) throw Error('Select source files first.')
  for(const file of files){
    if(typeof file?.text!=='string') throw Error('Provide source text.')
    if(only)continue
    for(const [,key,v] of file.text.replace(/\/\*[\s\S]*?\*\/|<!--[\s\S]*?-->/g,'').matchAll(/--([\w-]+)\s*:\s*([^;{}]+)(?=;|})/g)){
      if(!variables.has(key)||variables.get(key)===v.trim()) variables.set(key,v.trim())
      else variables.set(key,null)
    }
  }
  for(const {path,text:source,rendered} of files){
    if(typeof path!=='string'||!path||/[\r\n]/.test(path)||seen.has(path)||typeof source!=='string'||source.includes('\0'))
      throw Error('Use unique text file paths. Scan duplicate names separately.')
    seen.add(path)
    const code=source.replace(/\/\*[\s\S]*?\*\/|<!--[\s\S]*?-->/g,m=>m.replace(/[^\r\n]/g,' '))
    const starts=[0]
    for(const m of code.matchAll(/\n/g)) starts.push(m.index+1)
    function add(index,rule,priority,fix,accessibility=false,copy=null,safeEvidence=null){
      if(findings.length>=1000) throw Error('Too many findings. Scan smaller groups of files.')
      let lo=0,hi=starts.length
      while(lo+1<hi){
        const mid=(lo+hi)>>1
        if(starts[mid]<=index) lo=mid
        else hi=mid
      }
      const line=lo+1,column=index-starts[lo]+1
      const evidence=copy?copy.evidence:safeEvidence??source.slice(Math.max(starts[lo],index-32),Math.min(starts[line]??source.length,index+124)).trim()
      const id=JSON.stringify([path,line,column,rule,evidence])
      const approval=copy?null:exceptions.find(e=>e.id===id)
      findings.push({id,path,line,column,rule,priority:'P'+priority,evidence,fix,accessibility,
        accepted:!!approval&&!accessibility,reason:approval?.reason||'',
        ...(copy?{content:true,category:copy.category,language:copy.language,role:copy.role}:{})})
    }
    const checked=reviewCopy(path,source,add,language,rendered)
    content.fragments+=checked.fragments
    if(!checked.fragments&&!/\.(?:css|scss|less)$/i.test(path))content.skipped.push(path)
    if(checked.partial)content.notes.push('Partial content sample in '+path+'. Review long or deeply nested copy manually.')
    if(only||/\.(?:json|md|markdown|txt)$/i.test(path))continue
    uxSignals(path,source,(index,rule,check,evidence,fix)=>add(index,rule,2,fix,['ux-silent-error','ux-paste-blocked','ux-auto-submit'].includes(rule),null,evidence),true)
    performanceSignals(code,path,performanceDefaults,(index,rule,detail,fix)=>{
      if(rule==='size')add(index,'size',3,fix)
      else add(index,'perf-'+rule,2,detail+'. '+fix)
    })
    for(const [name,p,re,fix,access] of rules){
      for(const m of code.matchAll(re)){
        if(name==='font'&&(design.enabled||design.answers.migration==='preserve')) continue
        add(m.index,name,p,fix,access)
      }
    }
    if(design.fonts?.length) for(const m of code.matchAll(/\bfont-family\s*:\s*([^;}\n]+)/gi)){
      const selector=code.slice(Math.max(0,m.index-250),m.index).split('{').at(-2)?.split('}').at(-1)?.trim()
      const allowed=selector==='body'&&design.fonts[1]?design.fonts[1]:design.fonts[0]
      if(!/^(?:var\(|inherit\b)/.test(m[1])&&family(m[1])!==family(allowed))
        add(m.index,'font',2,'Verify this role against '+allowed+' and approved fallbacks.')
    }
    inspectStyle(code,design,add,variables,luminance)
    structure.push(structuralAudit(code,path,design,variables,add))
  }
  findings.sort((a,b)=>a.priority.localeCompare(b.priority)||(a.path<b.path?-1:a.path>b.path?1:0)||a.line-b.line||a.column-b.column)
  const counts={P0:0,P1:0,P2:0,P3:0}
  for(const f of findings) if(!f.accepted) counts[f.priority]++
  const unmatched=exceptions.filter(e=>!findings.some(f=>f.id===e.id))
  for(const f of findings) f.status=f.accepted?'APPROVED EXCEPTION':f.priority==='P0'||f.priority==='P1'?'FAIL':'REVIEW'
  if(files.some(f=>f.rendered))content.notes.unshift('Rendered preview. Locations are sampled block numbers and offsets, not source lines. Check unvisited states separately.')
  if(content.skipped.length)content.notes.push('No recognizable text fragments in '+content.skipped.length+' file(s). Check dynamic content separately.')
  if(!content.fragments&&only)content.notes.unshift('UNTESTED — No supported copy found. Supply text or rendered content.')
  if(design.answers.topic19)content.notes.unshift('Saved product language and tone: '+design.answers.topic19)
  return {scope,structure,files:[...seen].sort(),findings,counts,unmatched,content,policy:only?'Content review':design.enabled?'scoped':'general checks only',
    notes:[...(!only&&design.enabled?design.notes:[]),...(only||content.fragments?content.notes:[])],
    limits:only?'Content review. Check translations, runtime substitutions and user flows separately.':'Static review only. Check saved choices, computed styles, breakpoints, focus, keyboard, touch, motion and accessibility manually. No conformance claim.'}
}

// Only plain, unique :root declarations in an explicitly selected token sheet.
// No selectors, expressions, template syntax, comments, or automatic aesthetic decisions.
export function repair(files,input){
  const design=compile(input)
  if(!design.enabled||design.notes.length||design.existing||design.answers.custom==='free-form')
    throw Error('Repair needs a complete unambiguous new-area record. Review migration and open choices manually.')
  if(files.length!==1||!files[0].path.endsWith('.css')) throw Error('Select one scoped CSS token file.')
  const {path,text:original}=files[0]
  if(!/^\s*:root\s*\{\s*(?:--[a-z][a-z0-9-]*\s*:\s*[^;{}]+;\s*)+\}\s*$/.test(original)||original.includes('/*'))
    throw Error('Repair requires a dedicated :root token sheet. Review mixed or commented sources manually.')
  const declarations=[...original.matchAll(/--([a-z][a-z0-9-]*)\s*:\s*([^;]+);/g)]
  if(new Set(declarations.map(m=>m[1])).size!==declarations.length) throw Error('Duplicate tokens require review.')
  const before=audit(files,input)
  if(before.unmatched.length||before.findings.some(f=>f.reason)) throw Error('Resolve recorded approvals before editing this sheet.')
  const cycles=[],changes=[]
  let source=original,after=before
  for(let round=1;round<=3;round++){
    const previous=changes.length
    const candidate=source.replace(/--([a-z][a-z0-9-]*)\s*:\s*([^;]+);/g,(raw,key,old)=>{
      const value=design.tokens[key]
      if(!value||value===old.trim()||!/^(\d+(\.\d+)?(rem|px|ms)|#[a-f0-9]{3,6})$/i.test(value)||
         !/^(?:\d+(?:\.\d+)?(?:rem|px|ms)|#[a-f0-9]{3,6})$/i.test(old.trim())||
         !after.findings.some(f=>f.rule==='token'&&f.fix.startsWith('Compare --'+key+' '))) return raw
      changes.push({key,from:old.trim(),to:value})
      return raw.slice(0,raw.indexOf(':')+1)+' '+value+';'
    })
    if(changes.length===previous) break
    const checked=audit([{path,text:candidate}],input)
    if(checked.counts.P1>=after.counts.P1||checked.counts.P0>after.counts.P0||checked.findings.some(f=>f.accessibility))
      throw Error('Automatic repair stopped. Review the findings manually.')
    cycles.push({round,before:after.counts,after:checked.counts})
    source=candidate
    after=checked
    if(!after.findings.some(f=>f.rule==='token')) break
  }
  return {before,after,cycles,changes,source}
}

export function formatAudit(report){
  return ['Gogh review — '+report.scope,report.files.length+' file(s) checked. '+Object.entries(report.counts).map(([p,n])=>p+' '+n).join(' · '),
    report.policy,...report.notes,...report.findings.map(f=>[f.status+' '+f.priority+' '+f.path+':'+f.line+':'+f.column+' '+f.rule+(f.accepted?' (approved)':''),
      f.evidence,f.fix,f.reason&&'Approval note: '+f.reason].filter(Boolean).join('\n')),
    'Approvals unmatched in this scan: '+report.unmatched.length,report.limits].join('\n\n')
}
