import type {
  ActivityItem,
  Document,
  DocumentFilters,
  DocumentStats,
  DocumentsResponse,
} from "./types";

const daysAgo = (days: number, hours = 10) => {
  const date = new Date();
  date.setDate(date.getDate() - days);
  date.setHours(hours, 0, 0, 0);
  return date.toISOString();
};

const mockDocuments: Document[] = [
  {
    id: "doc-001",
    title: "Annual General Meeting Minutes 2026",
    status: "PENDING",
    createdAt: daysAgo(0),
    updatedAt: daysAgo(0),
    createdBy: { id: "user-chair-001", fullName: "Grace Njeri" },
    signers: [
      { id: "member-001", fullName: "Amina Wanjiku", signed: false },
      { id: "secretary-001", fullName: "Peter Mwangi", signed: false },
    ],
  },
  {
    id: "doc-002",
    title: "Community Hall Maintenance Agreement",
    status: "SIGNED",
    createdAt: daysAgo(1),
    updatedAt: daysAgo(0, 14),
    createdBy: { id: "user-chair-001", fullName: "Grace Njeri" },
    signers: [
      {
        id: "member-001",
        fullName: "Amina Wanjiku",
        signed: true,
        signedAt: daysAgo(0, 14),
      },
      { id: "secretary-001", fullName: "Peter Mwangi", signed: false },
    ],
  },
  {
    id: "doc-003",
    title: "2026 Budget Approval",
    status: "COMPLETED",
    createdAt: daysAgo(2),
    updatedAt: daysAgo(1, 15),
    createdBy: { id: "user-chair-001", fullName: "Grace Njeri" },
    signers: [
      {
        id: "member-001",
        fullName: "Amina Wanjiku",
        signed: true,
        signedAt: daysAgo(1, 11),
      },
      {
        id: "secretary-001",
        fullName: "Peter Mwangi",
        signed: true,
        signedAt: daysAgo(1, 15),
      },
    ],
  },
  {
    id: "doc-004",
    title: "Volunteer Code of Conduct",
    status: "PENDING",
    createdAt: daysAgo(3),
    updatedAt: daysAgo(2),
    createdBy: { id: "user-chair-001", fullName: "Grace Njeri" },
    signers: [
      { id: "member-002", fullName: "David Kiptoo", signed: false },
      { id: "secretary-001", fullName: "Peter Mwangi", signed: false },
    ],
  },
  {
    id: "doc-005",
    title: "Quarterly Financial Report - Q3",
    status: "COMPLETED",
    createdAt: daysAgo(5),
    updatedAt: daysAgo(3, 13),
    createdBy: { id: "user-chair-001", fullName: "Grace Njeri" },
    signers: [
      {
        id: "member-002",
        fullName: "David Kiptoo",
        signed: true,
        signedAt: daysAgo(4),
      },
      {
        id: "secretary-001",
        fullName: "Peter Mwangi",
        signed: true,
        signedAt: daysAgo(3, 13),
      },
    ],
  },
  {
    id: "doc-006",
    title: "Supplier Services Contract",
    status: "SIGNED",
    createdAt: daysAgo(6),
    updatedAt: daysAgo(4, 12),
    createdBy: { id: "user-chair-001", fullName: "Grace Njeri" },
    signers: [
      {
        id: "member-001",
        fullName: "Amina Wanjiku",
        signed: true,
        signedAt: daysAgo(5),
      },
      { id: "secretary-001", fullName: "Peter Mwangi", signed: false },
    ],
  },
  {
    id: "doc-007",
    title: "Safeguarding Policy Review",
    status: "PENDING",
    createdAt: daysAgo(8),
    updatedAt: daysAgo(7),
    createdBy: { id: "secretary-001", fullName: "Peter Mwangi" },
    signers: [
      { id: "member-001", fullName: "Amina Wanjiku", signed: false },
      { id: "user-chair-001", fullName: "Grace Njeri", signed: false },
    ],
  },
  {
    id: "doc-008",
    title: "New Member Welcome Pack",
    status: "COMPLETED",
    createdAt: daysAgo(10),
    updatedAt: daysAgo(8, 16),
    createdBy: { id: "user-chair-001", fullName: "Grace Njeri" },
    signers: [
      {
        id: "member-003",
        fullName: "James Otieno",
        signed: true,
        signedAt: daysAgo(9),
      },
      {
        id: "secretary-001",
        fullName: "Peter Mwangi",
        signed: true,
        signedAt: daysAgo(8, 16),
      },
    ],
  },
  {
    id: "doc-009",
    title: "Equipment Loan Agreement",
    status: "SIGNED",
    createdAt: daysAgo(12),
    updatedAt: daysAgo(10, 9),
    createdBy: { id: "user-chair-001", fullName: "Grace Njeri" },
    signers: [
      {
        id: "member-001",
        fullName: "Amina Wanjiku",
        signed: true,
        signedAt: daysAgo(11),
      },
      { id: "secretary-001", fullName: "Peter Mwangi", signed: false },
    ],
  },
  {
    id: "doc-010",
    title: "Data Protection Notice",
    status: "COMPLETED",
    createdAt: daysAgo(14),
    updatedAt: daysAgo(12),
    createdBy: { id: "secretary-001", fullName: "Peter Mwangi" },
    signers: [
      {
        id: "member-002",
        fullName: "David Kiptoo",
        signed: true,
        signedAt: daysAgo(13),
      },
      {
        id: "user-chair-001",
        fullName: "Grace Njeri",
        signed: true,
        signedAt: daysAgo(12),
      },
    ],
  },
  {
    id: "doc-011",
    title: "Emergency Response Plan",
    status: "PENDING",
    createdAt: daysAgo(16),
    updatedAt: daysAgo(15),
    createdBy: { id: "user-chair-001", fullName: "Grace Njeri" },
    signers: [
      { id: "member-003", fullName: "James Otieno", signed: false },
      { id: "secretary-001", fullName: "Peter Mwangi", signed: false },
    ],
  },
  {
    id: "doc-012",
    title: "Venue Hire Terms",
    status: "COMPLETED",
    createdAt: daysAgo(19),
    updatedAt: daysAgo(17, 14),
    createdBy: { id: "secretary-001", fullName: "Peter Mwangi" },
    signers: [
      {
        id: "member-001",
        fullName: "Amina Wanjiku",
        signed: true,
        signedAt: daysAgo(18),
      },
      {
        id: "user-chair-001",
        fullName: "Grace Njeri",
        signed: true,
        signedAt: daysAgo(17, 14),
      },
    ],
  },
  {
    id: "doc-013",
    title: "Staff Leave Policy",
    status: "SIGNED",
    createdAt: daysAgo(22),
    updatedAt: daysAgo(20),
    createdBy: { id: "user-chair-001", fullName: "Grace Njeri" },
    signers: [
      {
        id: "member-002",
        fullName: "David Kiptoo",
        signed: true,
        signedAt: daysAgo(21),
      },
      { id: "secretary-001", fullName: "Peter Mwangi", signed: false },
    ],
  },
  {
    id: "doc-014",
    title: "School Outreach Partnership",
    status: "COMPLETED",
    createdAt: daysAgo(25),
    updatedAt: daysAgo(23, 12),
    createdBy: { id: "user-chair-001", fullName: "Grace Njeri" },
    signers: [
      {
        id: "member-003",
        fullName: "James Otieno",
        signed: true,
        signedAt: daysAgo(24),
      },
      {
        id: "secretary-001",
        fullName: "Peter Mwangi",
        signed: true,
        signedAt: daysAgo(23, 12),
      },
    ],
  },
  {
    id: "doc-015",
    title: "Annual Insurance Renewal",
    status: "PENDING",
    createdAt: daysAgo(28),
    updatedAt: daysAgo(26),
    createdBy: { id: "user-chair-001", fullName: "Grace Njeri" },
    signers: [
      { id: "member-001", fullName: "Amina Wanjiku", signed: false },
      { id: "secretary-001", fullName: "Peter Mwangi", signed: false },
    ],
  },
  {
    id: "doc-016",
    title: "Community Outreach Schedule",
    status: "COMPLETED",
    createdAt: daysAgo(32),
    updatedAt: daysAgo(30, 11),
    createdBy: { id: "secretary-001", fullName: "Peter Mwangi" },
    signers: [
      {
        id: "member-002",
        fullName: "David Kiptoo",
        signed: true,
        signedAt: daysAgo(31),
      },
      {
        id: "user-chair-001",
        fullName: "Grace Njeri",
        signed: true,
        signedAt: daysAgo(30, 11),
      },
    ],
  },
  {
    id: "doc-017",
    title: "Asset Register Confirmation",
    status: "SIGNED",
    createdAt: daysAgo(36),
    updatedAt: daysAgo(34),
    createdBy: { id: "user-chair-001", fullName: "Grace Njeri" },
    signers: [
      {
        id: "member-001",
        fullName: "Amina Wanjiku",
        signed: true,
        signedAt: daysAgo(35),
      },
      { id: "secretary-001", fullName: "Peter Mwangi", signed: false },
    ],
  },
  {
    id: "doc-018",
    title: "Board Meeting Attendance Record",
    status: "COMPLETED",
    createdAt: daysAgo(40),
    updatedAt: daysAgo(38, 15),
    createdBy: { id: "secretary-001", fullName: "Peter Mwangi" },
    signers: [
      {
        id: "member-003",
        fullName: "James Otieno",
        signed: true,
        signedAt: daysAgo(39),
      },
      {
        id: "user-chair-001",
        fullName: "Grace Njeri",
        signed: true,
        signedAt: daysAgo(38, 15),
      },
    ],
  },
];

const mockActivity: ActivityItem[] = [
  { id: "activity-001", message: "Amina Wanjiku signed Community Hall Maintenance Agreement", createdAt: daysAgo(0, 14) },
  { id: "activity-002", message: "Annual General Meeting Minutes 2026 was sent for signing", createdAt: daysAgo(0, 10) },
  { id: "activity-003", message: "2026 Budget Approval was completed", createdAt: daysAgo(1, 15) },
  { id: "activity-004", message: "Peter Mwangi added the Safeguarding Policy Review", createdAt: daysAgo(7, 9) },
  { id: "activity-005", message: "Quarterly Financial Report - Q3 was completed", createdAt: daysAgo(3, 13) },
  { id: "activity-006", message: "Supplier Services Contract was sent for signing", createdAt: daysAgo(6, 11) },
];

const waitForMockLatency = () =>
  new Promise<void>((resolve) => setTimeout(resolve, 300));

export async function getDocuments(
  filters: DocumentFilters = {},
): Promise<DocumentsResponse> {
  await waitForMockLatency();
  const page = Math.max(1, filters.page ?? 1);
  const pageSize = Math.max(1, filters.pageSize ?? 20);
  const search = filters.search?.trim().toLocaleLowerCase();
  const filtered = mockDocuments
    .filter((document) => !filters.status || document.status === filters.status)
    .filter(
      (document) =>
        !filters.awaitingMe ||
        (document.status === "PENDING" &&
          document.signers.some((signer) => !signer.signed)),
    )
    .filter(
      (document) =>
        !search ||
        [
          document.title,
          document.createdBy.fullName,
          ...document.signers.map((signer) => signer.fullName),
        ].some((value) => value.toLocaleLowerCase().includes(search)),
    )
    .sort(
      (first, second) =>
        new Date(second.createdAt).getTime() -
        new Date(first.createdAt).getTime(),
    );
  const start = (page - 1) * pageSize;

  return {
    documents: filtered.slice(start, start + pageSize),
    total: filtered.length,
    page,
    pageSize,
  };
}

export async function getDocumentStats(): Promise<DocumentStats> {
  await waitForMockLatency();
  const now = new Date();
  const startOfWeek = new Date(now);
  const day = (now.getDay() + 6) % 7;
  startOfWeek.setDate(now.getDate() - day);
  startOfWeek.setHours(0, 0, 0, 0);
  const completed = mockDocuments.filter(
    (document) => document.status === "COMPLETED",
  );

  return {
    pending: mockDocuments.filter((document) => document.status === "PENDING")
      .length,
    signed: mockDocuments.filter((document) => document.status === "SIGNED")
      .length,
    completed: completed.length,
    completedThisWeek: completed.filter(
      (document) => new Date(document.updatedAt).getTime() >= startOfWeek.getTime(),
    ).length,
    totalCompleted: completed.length,
  };
}

export async function getRecentActivity(): Promise<ActivityItem[]> {
  await waitForMockLatency();
  return [...mockActivity].sort(
    (first, second) =>
      new Date(second.createdAt).getTime() -
      new Date(first.createdAt).getTime(),
  );
}
