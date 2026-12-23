// Trust Centre documents. `file` = migrated copy in trust/*.md (rendered by trust-doc.dc.html). null = not yet migrated.
// Source of every document: https://niranjan-kebs.github.io/trust-center/<id>/ (copied verbatim).
export const groups = [
  { id: 'tc-use', icon: 'file-text', title: 'How you can use the service', docs: [
    { id: 'terms-of-service', label: 'Terms of Service', h1: 'KEBS.AI Terms of Service', file: '/wp-content/uploads/kebs-assets/trust/terms-of-service.md' },
    { id: 'community-guidelines', label: 'Community Standards', h1: 'Community Guidelines', file: '/wp-content/uploads/kebs-assets/trust/community-guidelines.md' },
    { id: 'cloud-status', label: 'Cloud Status', external: 'https://statuspage.freshping.io/61388-KEBS' } ] },
  { id: 'tc-info', icon: 'database', title: 'How KEBS.AI manages your information', docs: [
    { id: 'privacy-principles', label: 'Privacy Principles', h1: 'Privacy Principles', file: '/wp-content/uploads/kebs-assets/trust/privacy-principles.md' },
    { id: 'data-protection-agreement', label: 'Data Protection Agreement', h1: 'Data Protection Agreement', file: '/wp-content/uploads/kebs-assets/trust/data-protection-agreement.md' },
    { id: 'gdpr-compliance', label: 'GDPR Compliance', h1: 'GDPR Compliance', file: '/wp-content/uploads/kebs-assets/trust/gdpr-compliance.md' },
    { id: 'data-management', label: 'Data Management', h1: 'KEBS.AI and Data Management', file: '/wp-content/uploads/kebs-assets/trust/data-management.md' },
    { id: 'general-terms-and-conditions', label: 'General Terms and Conditions', h1: 'General Terms and Conditions', file: '/wp-content/uploads/kebs-assets/trust/general-terms-and-conditions.md' } ] },
  { id: 'tc-customers', icon: 'users', title: 'For customers', docs: [
    { id: 'security-policy', label: 'Security Policy', h1: 'Security Policy', file: '/wp-content/uploads/kebs-assets/trust/security-policy.md' },
    { id: 'accessibility-policy', label: 'Accessibility Policy', h1: 'Accessibility Policy', file: '/wp-content/uploads/kebs-assets/trust/accessibility-policy.md' },
    { id: 'support-services', label: 'Support Services', h1: 'Support Services', file: '/wp-content/uploads/kebs-assets/trust/support-services.md' } ] },
  { id: 'tc-partners', icon: 'handshake', title: 'For partners', docs: [
    { id: 'partner-terms-and-conditions', label: 'Partner Terms and Conditions', h1: 'Partner Terms and Conditions', file: '/wp-content/uploads/kebs-assets/trust/partner-terms-and-conditions.md' },
    { id: 'end-user-license-agreement', label: 'End User License Agreement', h1: 'KEBS.AI End-user License Agreement', file: '/wp-content/uploads/kebs-assets/trust/end-user-license-agreement.md' },
    { id: 'service-level-agreement', label: 'Service Level Agreement', h1: 'Service Level Agreements', file: '/wp-content/uploads/kebs-assets/trust/service-level-agreement.md' } ] },
  { id: 'tc-security', icon: 'shield-check', title: 'Security compliance', docs: [
    { id: 'security-compliance', label: 'Security compliance (September 2023)', h1: 'Security compliance (September 2023)', file: '/wp-content/uploads/kebs-assets/trust/security-compliance.md' } ] }
];
// Website policies: own pages (privacy.dc.html, terms.dc.html), not listed on the Trust Center page.
groups.push({ id: 'site-legal', icon: 'file-text', title: 'Website policies', hidden: true, docs: [
    { id: 'privacy-policy', label: 'Privacy policy', h1: 'Privacy policy', file: '/wp-content/uploads/kebs-assets/trust/privacy-policy.md', page: '/privacy/' },
    { id: 'terms-of-use', label: 'Terms of use', h1: 'Terms of use', file: '/wp-content/uploads/kebs-assets/trust/terms-of-use.md', page: '/terms/' } ] });
export const allDocs = groups.flatMap(g => g.docs.map(d => ({ ...d, group: g.title })));
export default { groups, allDocs };
