export const SLA_POLICY = {
  'Public Safety': { hours: 24, label: '24 hrs', escalationInterval: 24 },
  'Sanitation': { hours: 48, label: '48 hrs', escalationInterval: 48 },
  'Infrastructure': { hours: 168, label: '7 days', escalationInterval: 72 }, // 7 days = 168 hours, escalate every 3 days (72h)
  'Encroachment': { hours: 360, label: '15 days', escalationInterval: 168 }, // 15 days = 360 hours, escalate weekly (168h)
};

export const ESCALATION_LEVELS = [
  'Field Staff',
  'Ward Officer',
  'Zonal Officer',
  'Commissioner'
];

export const CATEGORIES = [
  'Sanitation',
  'Infrastructure',
  'Encroachment',
  'Public Safety'
];

export const WARDS = [
  'Ward 1 - Downtown',
  'Ward 2 - North Hills',
  'Ward 3 - Eastside',
  'Ward 4 - Westend'
];

export const DEPARTMENTS = [
  'Waste Management',
  'Roads & Infrastructure',
  'Police/Security',
  'City Planning',
  'Parks & Recreation'
];
