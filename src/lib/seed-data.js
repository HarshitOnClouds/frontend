import { subDays, subHours } from 'date-fns';

const generateMockDate = (daysAgo, hoursAgo = 0) => {
  return subHours(subDays(new Date(), daysAgo), hoursAgo).toISOString();
};

export const mockReports = [
  {
    id: 'REP-8492',
    category: 'Public Safety',
    description: 'Open manhole cover on main street, very dangerous for pedestrians.',
    photo: 'https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?auto=format&fit=crop&q=80&w=400',
    ward: 'Ward 1 - Downtown',
    location: { lat: 28.6139, lng: 77.2090 },
    isAnonymous: false,
    citizenName: 'Rahul Kumar',
    citizenPhone: '9876543210',
    status: 'In Progress',
    createdAt: generateMockDate(1, 5),
    updatedAt: generateMockDate(0, 2),
    assignedTo: 'Roads & Infrastructure',
    escalationLevel: 'Ward Officer',
    adminNotes: [{ date: generateMockDate(0, 10), note: 'Barricades placed. Awaiting new cover.' }]
  },
  {
    id: 'REP-3921',
    category: 'Sanitation',
    description: 'Garbage piled up outside the community center for 3 days.',
    photo: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&q=80&w=400',
    ward: 'Ward 3 - Eastside',
    location: { lat: 28.6145, lng: 77.2100 },
    isAnonymous: true,
    citizenName: 'Anonymous Citizen',
    citizenPhone: '',
    status: 'Submitted',
    createdAt: generateMockDate(0, 2),
    updatedAt: generateMockDate(0, 2),
    assignedTo: null,
    escalationLevel: 'Field Staff',
    adminNotes: []
  },
  {
    id: 'REP-1044',
    category: 'Infrastructure',
    description: 'Huge pothole on the ring road causing traffic jams.',
    photo: 'https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?auto=format&fit=crop&q=80&w=400',
    ward: 'Ward 2 - North Hills',
    location: { lat: 28.6200, lng: 77.2150 },
    isAnonymous: false,
    citizenName: 'Priya Singh',
    citizenPhone: '9876500000',
    status: 'Acknowledged',
    createdAt: generateMockDate(8),
    updatedAt: generateMockDate(7),
    assignedTo: 'Roads & Infrastructure',
    escalationLevel: 'Zonal Officer',
    adminNotes: [{ date: generateMockDate(7), note: 'Inspection scheduled for next week.' }]
  },
  {
    id: 'REP-5532',
    category: 'Encroachment',
    description: 'Illegal food stalls blocking the entire pavement.',
    photo: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=400',
    ward: 'Ward 4 - Westend',
    location: { lat: 28.6300, lng: 77.2200 },
    isAnonymous: true,
    citizenName: 'Anonymous Citizen',
    citizenPhone: '',
    status: 'Resolved',
    createdAt: generateMockDate(20),
    updatedAt: generateMockDate(2),
    assignedTo: 'City Planning',
    escalationLevel: 'Field Staff',
    resolutionPhoto: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=400',
    adminNotes: [{ date: generateMockDate(2), note: 'Stalls removed and pavement cleared after issuing notices.' }]
  },
  {
    id: 'REP-7721',
    category: 'Sanitation',
    description: 'Blocked drain causing waterlogging.',
    photo: null,
    ward: 'Ward 1 - Downtown',
    location: { lat: 28.6110, lng: 77.2050 },
    isAnonymous: false,
    citizenName: 'Amit Sharma',
    citizenPhone: '9811122233',
    status: 'Closed',
    resolution: 'False/Duplicate',
    falseReason: 'Vendor harassment risk',
    createdAt: generateMockDate(5),
    updatedAt: generateMockDate(4),
    assignedTo: 'Waste Management',
    escalationLevel: 'Field Staff',
    adminNotes: [{ date: generateMockDate(4), note: 'Marked as duplicate of REP-7720. Investigation showed it might be false reporting.' }]
  }
];
