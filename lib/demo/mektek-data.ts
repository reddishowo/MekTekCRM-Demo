import crypto from "crypto";

import { buildMektekFinancialSummary } from "@/lib/mektek/financials";
import { normalizePhoneNumber } from "@/lib/phone";

type DemoOrderStatus = "ACTIVE" | "PENDING" | "COMPLETE";

type DemoTechnician = {
  id: string;
  name: string;
  email: string;
  phone: string;
};

type DemoLineItem = {
  kind: "service" | "sparepart";
  source: "manual" | "catalog";
  catalogItemId: string | null;
  name: string;
  machine: string | null;
  partNumber: string | null;
  catalogPartNumber: string | null;
  quantity: number;
  unit: "JOB" | "PCS";
  unitPrice: number;
  total: number;
};

type DemoOrder = {
  id: string;
  title: string;
  content: string;
  priority: string;
  taskStatus: DemoOrderStatus;
  user: string | null;
  createdBy: string;
  updatedBy: string;
  createdAt: Date;
  updatedAt: Date;
  dueDateAt: Date | null;
  tags: Record<string, unknown>;
  assigned_user: {
    id: string;
    name: string;
    email: string;
  } | null;
  comments?: Array<{
    id: string;
    comment: string;
    createdAt: Date;
    assigned_user: {
      id: string;
      name: string;
    } | null;
  }>;
};

type DemoCatalogItem = {
  id: string;
  machine: string;
  rowNumber: number;
  illustration: string | null;
  imagePath: string | null;
  partNumber: string | null;
  catalogPartNumber: string | null;
  description: string;
  quantity: string | null;
  price: number | null;
  remark: string | null;
  searchText: string;
};

type DemoCustomer = {
  id: string;
  username: string;
  phone: string;
  phoneNormalized: string;
  address: string | null;
  createdAt: Date;
  updatedAt: Date;
  serviceCount: number;
  user: {
    id: string;
    name: string;
    email: string;
    userStatus: "ACTIVE" | "PENDING" | "INACTIVE";
    userLanguage: "cz" | "en" | "de" | "uk";
    isAdmin: boolean;
    mektekRole: "CS" | "TECHNICIAN" | null;
    lastLoginAt: Date | null;
  } | null;
};

const day = 24 * 60 * 60 * 1000;

const dateFromNow = (days: number, hour = 9, minute = 0) => {
  const date = new Date();
  date.setHours(hour, minute, 0, 0);
  date.setTime(date.getTime() + days * day);
  return date;
};

const technicians: DemoTechnician[] = [
  {
    id: "demo-tech-adi",
    name: "Adi Pratama",
    email: "adi.pratama@mektek.demo",
    phone: "+6281290011101",
  },
  {
    id: "demo-tech-sari",
    name: "Sari Wulandari",
    email: "sari.wulandari@mektek.demo",
    phone: "+6281290011102",
  },
];

const catalogItems: DemoCatalogItem[] = [
  {
    id: "demo-filter-hydraulic-01",
    machine: "Excavator PC200",
    rowNumber: 12,
    illustration: "Hydraulic system",
    imagePath: null,
    partNumber: "HF-200-01",
    catalogPartNumber: "PC200-HYD-FLTR",
    description: "Hydraulic return filter",
    quantity: "1 PCS",
    price: 875000,
    remark: "Fast moving",
    searchText: "excavator pc200 hydraulic return filter hf-200-01 pc200-hyd-fltr fast moving",
  },
  {
    id: "demo-seal-kit-02",
    machine: "Wheel Loader WA320",
    rowNumber: 28,
    illustration: "Cylinder assembly",
    imagePath: null,
    partNumber: "SK-WA320",
    catalogPartNumber: "WA320-LIFT-SEAL",
    description: "Lift cylinder seal kit",
    quantity: "1 SET",
    price: 1250000,
    remark: "Check rod condition before install",
    searchText: "wheel loader wa320 lift cylinder seal kit sk-wa320 wa320-lift-seal",
  },
  {
    id: "demo-oil-engine-03",
    machine: "Bulldozer D65",
    rowNumber: 34,
    illustration: "Engine service",
    imagePath: null,
    partNumber: "EO-15W40",
    catalogPartNumber: "D65-ENG-OIL",
    description: "Engine oil 15W-40 heavy duty",
    quantity: "20 L",
    price: 1680000,
    remark: "Demo stock",
    searchText: "bulldozer d65 engine oil 15w-40 heavy duty eo-15w40 d65-eng-oil demo stock",
  },
  {
    id: "demo-brake-pad-04",
    machine: "Forklift FD30",
    rowNumber: 41,
    illustration: "Brake system",
    imagePath: null,
    partNumber: "BP-FD30",
    catalogPartNumber: "FD30-BRAKE-PAD",
    description: "Brake pad set",
    quantity: "1 SET",
    price: 540000,
    remark: "Use per axle",
    searchText: "forklift fd30 brake pad set bp-fd30 fd30-brake-pad",
  },
];

const customers: DemoCustomer[] = [
  {
    id: "demo-cust-bima",
    username: "Bima Konstruksi",
    phone: "+6281291002201",
    phoneNormalized: normalizePhoneNumber("+6281291002201"),
    address: "Jl. Industri Raya No. 18, Balikpapan",
    createdAt: dateFromNow(-30),
    updatedAt: dateFromNow(-1),
    serviceCount: 4,
    user: {
      id: "demo-user-bima",
      name: "Bima Konstruksi",
      email: "bima@customer.demo",
      userStatus: "ACTIVE",
      userLanguage: "en",
      isAdmin: false,
      mektekRole: null,
      lastLoginAt: dateFromNow(-2, 14),
    },
  },
  {
    id: "demo-cust-nusantara",
    username: "Nusantara Quarry",
    phone: "+6281291002202",
    phoneNormalized: normalizePhoneNumber("+6281291002202"),
    address: "Site Quarry KM 12, Samarinda",
    createdAt: dateFromNow(-18),
    updatedAt: dateFromNow(-3),
    serviceCount: 2,
    user: {
      id: "demo-user-nusantara",
      name: "Nusantara Quarry",
      email: "ops@nusantara.demo",
      userStatus: "ACTIVE",
      userLanguage: "en",
      isAdmin: false,
      mektekRole: null,
      lastLoginAt: dateFromNow(-4, 10),
    },
  },
  {
    id: "demo-cust-mandiri",
    username: "Mandiri Rental",
    phone: "+6281291002203",
    phoneNormalized: normalizePhoneNumber("+6281291002203"),
    address: "Jl. Pelabuhan Baru No. 7, Makassar",
    createdAt: dateFromNow(-10),
    updatedAt: dateFromNow(-5),
    serviceCount: 1,
    user: {
      id: "demo-user-mandiri",
      name: "Mandiri Rental",
      email: "admin@mandirirental.demo",
      userStatus: "PENDING",
      userLanguage: "en",
      isAdmin: false,
      mektekRole: null,
      lastLoginAt: null,
    },
  },
];

const serviceItem = (name: string, price: number, quantity = 1): DemoLineItem => ({
  kind: "service",
  source: "manual",
  catalogItemId: null,
  name,
  machine: null,
  partNumber: null,
  catalogPartNumber: null,
  quantity,
  unit: "JOB",
  unitPrice: price,
  total: price * quantity,
});

const sparepartItem = (
  catalogItem: DemoCatalogItem,
  quantity = 1
): DemoLineItem => ({
  kind: "sparepart",
  source: "catalog",
  catalogItemId: catalogItem.id,
  name: catalogItem.description,
  machine: catalogItem.machine,
  partNumber: catalogItem.partNumber,
  catalogPartNumber: catalogItem.catalogPartNumber,
  quantity,
  unit: "PCS",
  unitPrice: catalogItem.price ?? 0,
  total: (catalogItem.price ?? 0) * quantity,
});

function makeOrder(input: {
  id: string;
  customer: DemoCustomer;
  vehicle: string;
  content: string;
  status: DemoOrderStatus;
  technician?: DemoTechnician;
  createdDays: number;
  updatedDays: number;
  dueDays: number | null;
  serviceItems: DemoLineItem[];
  sparepartItems: DemoLineItem[];
  discount?: number;
  tax?: number;
  amountPaid?: number;
  paymentStatus?: "paid" | "partial" | "unpaid";
  timeline: Array<{ id: string; description: string; days: number; completed: boolean }>;
}) {
  const createdAt = dateFromNow(input.createdDays, 8, 30);
  const updatedAt = dateFromNow(input.updatedDays, 15, 15);
  const dueDateAt = input.dueDays === null ? null : dateFromNow(input.dueDays, 17, 0);
  const tags = {
    module: "mektek",
    demo: true,
    serviceType: "Vehicle Service",
    customerToken: `${input.id}-token`,
    customerCode: `${input.id}-code`,
    vehicle: input.vehicle,
    customerName: input.customer.username,
    phone: input.customer.phone,
    phoneNormalized: input.customer.phoneNormalized,
    address: input.customer.address,
    technician: input.technician
      ? {
          id: input.technician.id,
          name: input.technician.name,
          email: input.technician.email,
          phone: input.technician.phone,
        }
      : null,
    catalogCustomerId: input.customer.id,
    completedVisitCount: input.customer.serviceCount,
    loyaltyTier: input.customer.serviceCount >= 3 ? "Gold" : "Starter",
    loyaltyDiscountRate: input.customer.serviceCount >= 3 ? 10 : 0,
    manualDiscount: input.discount ?? null,
    voucher: null,
    serviceItems: input.serviceItems,
    sparepartItems: input.sparepartItems,
    discount: input.discount ?? 0,
    tax: input.tax ?? 0,
    payment: {
      method: "transfer",
      amountPaid: input.amountPaid ?? 0,
      status: input.paymentStatus ?? "unpaid",
      updatedAt: updatedAt.toISOString(),
    },
    timeline: input.timeline.map((item) => ({
      id: item.id,
      description: item.description,
      createdAt: dateFromNow(item.days, 11).toISOString(),
      completed: item.completed,
    })),
    whatsapp: {
      lastStatus: input.status,
      demoQueuedAt: updatedAt.toISOString(),
    },
  };

  return {
    id: input.id,
    title: `MEKTEK Service - ${input.vehicle}`,
    content: input.content,
    priority: "medium",
    taskStatus: input.status,
    user: input.technician?.id ?? null,
    createdBy: "demo-admin",
    updatedBy: "demo-admin",
    createdAt,
    updatedAt,
    dueDateAt,
    tags,
    assigned_user: input.technician
      ? {
          id: input.technician.id,
          name: input.technician.name,
          email: input.technician.email,
        }
      : null,
    comments: [
      {
        id: `${input.id}-comment-1`,
        comment: "Demo note: customer requested a same-day progress update.",
        createdAt: dateFromNow(input.updatedDays, 13),
        assigned_user: input.technician
          ? { id: input.technician.id, name: input.technician.name }
          : null,
      },
    ],
  } satisfies DemoOrder;
}

function getOrders() {
  return [
    makeOrder({
      id: "demo-order-001",
      customer: customers[0],
      vehicle: "Excavator PC200 - EX-204",
      content: "Hydraulic response slow and oil temperature high.",
      status: "ACTIVE",
      technician: technicians[0],
      createdDays: -4,
      updatedDays: 0,
      dueDays: 0,
      serviceItems: [
        serviceItem("Hydraulic pressure inspection", 650000),
        serviceItem("System flushing and leak check", 950000),
      ],
      sparepartItems: [sparepartItem(catalogItems[0])],
      discount: 250000,
      amountPaid: 1000000,
      paymentStatus: "partial",
      timeline: [
        { id: "intake", description: "Service order received from customer.", days: -4, completed: true },
        { id: "diagnosis", description: "Hydraulic filter clogged, pressure test completed.", days: -2, completed: true },
        { id: "repair", description: "Replacement filter installed, final test pending.", days: 0, completed: false },
      ],
    }),
    makeOrder({
      id: "demo-order-002",
      customer: customers[1],
      vehicle: "Wheel Loader WA320 - WL-88",
      content: "Lift cylinder leaking during loading cycle.",
      status: "PENDING",
      technician: technicians[1],
      createdDays: -2,
      updatedDays: -1,
      dueDays: 2,
      serviceItems: [serviceItem("Cylinder removal and reseal", 1850000)],
      sparepartItems: [sparepartItem(catalogItems[1])],
      amountPaid: 0,
      paymentStatus: "unpaid",
      timeline: [
        { id: "intake", description: "Unit checked in and work bay assigned.", days: -2, completed: true },
        { id: "parts", description: "Seal kit reserved from demo inventory.", days: -1, completed: false },
      ],
    }),
    makeOrder({
      id: "demo-order-003",
      customer: customers[2],
      vehicle: "Forklift FD30 - FL-17",
      content: "Brake feels weak and pedal travel is too deep.",
      status: "COMPLETE",
      technician: technicians[0],
      createdDays: -8,
      updatedDays: 0,
      dueDays: -1,
      serviceItems: [serviceItem("Brake inspection and adjustment", 450000)],
      sparepartItems: [sparepartItem(catalogItems[3])],
      amountPaid: 1050000,
      paymentStatus: "paid",
      timeline: [
        { id: "intake", description: "Brake complaint confirmed during intake.", days: -8, completed: true },
        { id: "repair", description: "Brake pad set replaced and system adjusted.", days: -2, completed: true },
        { id: "done", description: "Road test completed, unit ready for pickup.", days: 0, completed: true },
      ],
    }),
    makeOrder({
      id: "demo-order-004",
      customer: customers[0],
      vehicle: "Bulldozer D65 - DZ-09",
      content: "Periodic engine service and undercarriage check.",
      status: "ACTIVE",
      technician: undefined,
      createdDays: -6,
      updatedDays: -3,
      dueDays: -2,
      serviceItems: [serviceItem("Engine periodic service", 1200000)],
      sparepartItems: [sparepartItem(catalogItems[2])],
      discount: 150000,
      amountPaid: 0,
      paymentStatus: "unpaid",
      timeline: [
        { id: "intake", description: "Periodic service request created.", days: -6, completed: true },
        { id: "waiting", description: "Waiting for technician assignment.", days: -3, completed: false },
      ],
    }),
  ];
}

function matchesQuery(query: string, values: Array<string | null | undefined>) {
  if (!query) return true;
  const normalized = query.toLowerCase();
  return values.some((value) => value?.toLowerCase().includes(normalized));
}

function paginate<T>(items: T[], requestedPage = 1, requestedPageSize = 10) {
  const pageSize = Math.min(Math.max(Number(requestedPageSize) || 10, 1), 60);
  const totalCount = items.length;
  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));
  const page = Math.min(Math.max(Number(requestedPage) || 1, 1), totalPages);
  return {
    items: items.slice((page - 1) * pageSize, page * pageSize),
    page,
    pageSize,
    totalCount,
    totalPages,
  };
}

export function getDemoMektekTechnicians() {
  return technicians;
}

export function searchDemoMektekCustomers(query: string) {
  const search = String(query ?? "").trim();
  if (search.length < 2) return [];
  const normalizedSearch = normalizePhoneNumber(search);

  return customers
    .filter((customer) =>
      matchesQuery(search, [
        customer.username,
        customer.phone,
        customer.phoneNormalized,
        normalizedSearch,
        customer.user?.email,
      ])
    )
    .slice(0, 8)
    .map((customer) => ({
      id: customer.id,
      name: customer.username,
      phone: customer.phone,
      phoneNormalized: customer.phoneNormalized,
      address: customer.address,
      source: "customer" as const,
    }));
}

export function searchDemoMektekCatalogItems(query: string) {
  const search = String(query ?? "").trim();
  if (search.length < 2) return [];
  return catalogItems
    .filter((item) =>
      matchesQuery(search, [
        item.searchText,
        item.description,
        item.machine,
        item.partNumber,
        item.catalogPartNumber,
      ])
    )
    .slice(0, 12)
    .map(({ searchText: _searchText, ...item }) => item);
}

export function listDemoMektekCatalogItems(input?: {
  query?: string;
  machine?: string;
  page?: number;
  pageSize?: number;
}) {
  const query = String(input?.query ?? "").trim();
  const machine = String(input?.machine ?? "").trim();
  const filtered = catalogItems.filter(
    (item) =>
      (!machine || item.machine === machine) &&
      matchesQuery(query, [
        item.searchText,
        item.description,
        item.machine,
        item.partNumber,
        item.catalogPartNumber,
        item.remark,
      ])
  );
  const paginated = paginate(filtered, input?.page, input?.pageSize ?? 24);
  const machines = Array.from(new Set(catalogItems.map((item) => item.machine))).sort();

  return {
    items: paginated.items.map(({ searchText: _searchText, ...item }) => item),
    machines,
    page: paginated.page,
    pageSize: paginated.pageSize,
    totalCount: paginated.totalCount,
    totalPages: paginated.totalPages,
  };
}

export function listDemoMektekCustomerUsers(input?: {
  query?: string;
  page?: number;
  pageSize?: number;
}) {
  const query = String(input?.query ?? "").trim();
  const filtered = customers.filter((customer) =>
    matchesQuery(query, [
      customer.username,
      customer.phone,
      customer.phoneNormalized,
      customer.user?.name,
      customer.user?.email,
    ])
  );
  const paginated = paginate(filtered, input?.page, input?.pageSize ?? 12);

  return {
    data: {
      items: paginated.items,
      page: paginated.page,
      pageSize: paginated.pageSize,
      totalCount: paginated.totalCount,
      totalPages: paginated.totalPages,
    },
  };
}

export function getDemoMektekServiceOrders(input?: {
  page?: number;
  pageSize?: number;
  dateFrom?: string;
  dateTo?: string;
}) {
  const dateFrom = String(input?.dateFrom ?? "").trim();
  const dateTo = String(input?.dateTo ?? "").trim();
  const from = dateFrom ? new Date(`${dateFrom}T00:00:00.000`) : null;
  const to = dateTo ? new Date(`${dateTo}T23:59:59.999`) : null;
  const filtered = getOrders()
    .filter((order) => {
      if (from && !Number.isNaN(from.getTime()) && order.createdAt < from) return false;
      if (to && !Number.isNaN(to.getTime()) && order.createdAt > to) return false;
      return true;
    })
    .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  const paginated = paginate(filtered, input?.page, input?.pageSize ?? 10);

  return {
    orders: paginated.items,
    page: paginated.page,
    pageSize: paginated.pageSize,
    totalCount: paginated.totalCount,
    totalPages: paginated.totalPages,
  };
}

export function getDemoMektekServiceOrderById(id: string) {
  return getOrders().find((order) => order.id === id) ?? null;
}

export function getDemoPublicMektekServiceOrder(id: string, token: string) {
  const order = getDemoMektekServiceOrderById(id);
  if (!order || order.tags.customerToken !== token) return null;
  return {
    id: order.id,
    content: order.content,
    dueDateAt: order.dueDateAt,
    taskStatus: order.taskStatus,
    createdAt: order.createdAt,
    updatedAt: order.updatedAt,
    tags: order.tags,
  };
}

export function getDemoPublicMektekServiceOrderByCode(code: string) {
  const order =
    getOrders().find((row) => row.tags.customerCode === String(code ?? "").trim()) ?? null;
  if (!order) return null;
  return {
    id: order.id,
    content: order.content,
    dueDateAt: order.dueDateAt,
    taskStatus: order.taskStatus,
    createdAt: order.createdAt,
    updatedAt: order.updatedAt,
    tags: order.tags,
  };
}

export function getDemoMektekDashboardSummary(
  now = new Date(),
  options?: {
    recentOrdersPage?: number;
    recentOrdersPageSize?: number;
  }
) {
  const orders = getOrders();
  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const todayEnd = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59, 999);
  let openOrders = 0;
  let dueToday = 0;
  let overdue = 0;
  let completedToday = 0;
  let unpaidBalance = 0;

  for (const order of orders) {
    const isComplete = order.taskStatus === "COMPLETE";
    const dueDate = order.dueDateAt ? new Date(order.dueDateAt) : null;
    const updatedAt = order.updatedAt ? new Date(order.updatedAt) : null;
    const financials = buildMektekFinancialSummary(order.tags, order.content);

    if (!isComplete) openOrders++;
    if (!isComplete && dueDate && dueDate >= todayStart && dueDate <= todayEnd) dueToday++;
    if (!isComplete && dueDate && dueDate < todayStart) overdue++;
    if (isComplete && updatedAt && updatedAt >= todayStart && updatedAt <= todayEnd) {
      completedToday++;
    }
    unpaidBalance += financials.balanceDue;
  }

  const recent = [...orders].sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime());
  const paginated = paginate(
    recent,
    options?.recentOrdersPage,
    options?.recentOrdersPageSize ?? 6
  );

  return {
    openOrders,
    dueToday,
    overdue,
    completedToday,
    unpaidBalance,
    recentOrders: paginated.items,
    recentOrdersPage: paginated.page,
    recentOrdersPageSize: paginated.pageSize,
    recentOrdersTotalCount: paginated.totalCount,
    recentOrdersTotalPages: paginated.totalPages,
  };
}

export function createDemoMektekServiceOrder(input: {
  customerName: string;
  vehicle: string;
  complaint: string;
  phone?: string;
  address?: string;
  locale?: string;
  appUrl: string;
}) {
  const id = `demo-order-${crypto.randomBytes(3).toString("hex")}`;
  const customerCode = `${id}-code`;
  const createdAt = new Date();
  const tags = {
    module: "mektek",
    demo: true,
    customerToken: `${id}-token`,
    customerCode,
    vehicle: input.vehicle,
    customerName: input.customerName,
    phone: input.phone ?? "",
    phoneNormalized: normalizePhoneNumber(input.phone ?? ""),
    address: input.address || null,
    catalogCustomerId: "demo-new-customer",
    completedVisitCount: 0,
    loyaltyTier: null,
    loyaltyDiscountRate: 0,
    serviceItems: [
      serviceItem(input.complaint && input.complaint !== "-" ? input.complaint : "Demo service item", 500000),
    ],
    sparepartItems: [],
    discount: 0,
    tax: 0,
    payment: {
      method: "cash",
      amountPaid: 0,
      status: "unpaid",
      updatedAt: null,
    },
    timeline: [
      {
        id: "demo-created",
        description: "Demo order created. This portfolio build does not persist new records.",
        createdAt: createdAt.toISOString(),
        completed: true,
      },
    ],
  };

  return {
    id,
    title: `MEKTEK Service - ${input.vehicle}`,
    content: input.complaint,
    priority: "medium",
    taskStatus: "ACTIVE" as DemoOrderStatus,
    user: null,
    createdBy: "demo-admin",
    updatedBy: "demo-admin",
    createdAt,
    updatedAt: createdAt,
    dueDateAt: null,
    tags,
    customerTrackingLink: `${input.appUrl}/${input.locale || "en"}/s/${customerCode}`,
  };
}

