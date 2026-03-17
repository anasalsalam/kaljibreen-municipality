import AsyncStorage from "@react-native-async-storage/async-storage";

// Types
export type ComplaintStatus = "جديدة" | "قيد المعالجة" | "مكتملة" | "مرفوضة";
export type ComplaintCategory =
  | "أعطال كهرباء"
  | "تسرب مياه"
  | "تراكم نفايات"
  | "أضرار الطرق"
  | "الإضاءة العامة"
  | "الخدمات الصحية"
  | "أخرى";

export interface Complaint {
  id: string;
  trackingNumber: string;
  subject: string;
  category: ComplaintCategory;
  location: string;
  description: string;
  submitterName: string;
  submitterPhone: string;
  submitterEmail: string;
  status: ComplaintStatus;
  createdAt: string;
  updatedAt: string;
  notes: string[];
  assignedTo?: string;
}

export type ProjectStatus = "مخطط" | "قيد التنفيذ" | "مكتمل" | "متوقف";

export interface Project {
  id: string;
  name: string;
  description: string;
  status: ProjectStatus;
  progress: number;
  startDate: string;
  endDate: string;
  budget: number;
  spent: number;
  department: string;
  location: string;
  manager: string;
}

export type LetterType = "صادر" | "وارد" | "داخلي";

export interface Letter {
  id: string;
  number: string;
  subject: string;
  type: LetterType;
  from: string;
  to: string;
  date: string;
  content: string;
  isRead: boolean;
  department: string;
}

export interface Employee {
  id: string;
  name: string;
  position: string;
  department: string;
  phone: string;
  email: string;
  salary: number;
  joinDate: string;
  status: "نشط" | "إجازة" | "غير نشط";
  nationalId: string;
}

// Storage Keys
const KEYS = {
  COMPLAINTS: "complaints",
  PROJECTS: "projects",
  LETTERS: "letters",
  EMPLOYEES: "employees",
  IS_LOGGED_IN: "is_logged_in",
};

// Generate tracking number
export function generateTrackingNumber(): string {
  const prefix = "BLD";
  const year = new Date().getFullYear();
  const random = Math.floor(Math.random() * 90000) + 10000;
  return `${prefix}-${year}-${random}`;
}

// Complaints
export async function getComplaints(): Promise<Complaint[]> {
  try {
    const data = await AsyncStorage.getItem(KEYS.COMPLAINTS);
    if (data) return JSON.parse(data);
    return getSampleComplaints();
  } catch {
    return getSampleComplaints();
  }
}

export async function saveComplaint(complaint: Complaint): Promise<void> {
  const complaints = await getComplaints();
  const index = complaints.findIndex((c) => c.id === complaint.id);
  if (index >= 0) {
    complaints[index] = complaint;
  } else {
    complaints.unshift(complaint);
  }
  await AsyncStorage.setItem(KEYS.COMPLAINTS, JSON.stringify(complaints));
}

export async function getComplaintByTracking(trackingNumber: string): Promise<Complaint | null> {
  const complaints = await getComplaints();
  return complaints.find((c) => c.trackingNumber === trackingNumber) || null;
}

// Projects
export async function getProjects(): Promise<Project[]> {
  try {
    const data = await AsyncStorage.getItem(KEYS.PROJECTS);
    if (data) return JSON.parse(data);
    return getSampleProjects();
  } catch {
    return getSampleProjects();
  }
}

// Letters
export async function getLetters(): Promise<Letter[]> {
  try {
    const data = await AsyncStorage.getItem(KEYS.LETTERS);
    if (data) return JSON.parse(data);
    return getSampleLetters();
  } catch {
    return getSampleLetters();
  }
}

// Employees
export async function getEmployees(): Promise<Employee[]> {
  try {
    const data = await AsyncStorage.getItem(KEYS.EMPLOYEES);
    if (data) return JSON.parse(data);
    return getSampleEmployees();
  } catch {
    return getSampleEmployees();
  }
}

// Auth
export async function setLoggedIn(value: boolean): Promise<void> {
  await AsyncStorage.setItem(KEYS.IS_LOGGED_IN, value ? "true" : "false");
}

export async function isLoggedIn(): Promise<boolean> {
  const value = await AsyncStorage.getItem(KEYS.IS_LOGGED_IN);
  return value === "true";
}

// Sample Data
function getSampleComplaints(): Complaint[] {
  return [
    {
      id: "1",
      trackingNumber: "BLD-2026-10234",
      subject: "انقطاع الكهرباء في حي الزهور",
      category: "أعطال كهرباء",
      location: "حي الزهور، شارع الملك فهد",
      description: "انقطاع متكرر للكهرباء في المنطقة منذ ثلاثة أيام",
      submitterName: "أحمد محمد العمري",
      submitterPhone: "0501234567",
      submitterEmail: "ahmed@example.com",
      status: "قيد المعالجة",
      createdAt: "2026-03-15T10:00:00Z",
      updatedAt: "2026-03-16T08:00:00Z",
      notes: ["تم استلام الشكوى وإحالتها لقسم الكهرباء"],
      assignedTo: "قسم الكهرباء",
    },
    {
      id: "2",
      trackingNumber: "BLD-2026-20567",
      subject: "تسرب مياه في الشارع الرئيسي",
      category: "تسرب مياه",
      location: "الشارع الرئيسي أمام المدرسة",
      description: "تسرب كبير في أنبوب المياه يسبب تجمع المياه",
      submitterName: "فاطمة علي السالم",
      submitterPhone: "0507654321",
      submitterEmail: "fatima@example.com",
      status: "جديدة",
      createdAt: "2026-03-16T14:00:00Z",
      updatedAt: "2026-03-16T14:00:00Z",
      notes: [],
    },
    {
      id: "3",
      trackingNumber: "BLD-2026-30891",
      subject: "تراكم نفايات في الحديقة العامة",
      category: "تراكم نفايات",
      location: "الحديقة العامة المركزية",
      description: "عدم رفع النفايات منذ أسبوع",
      submitterName: "خالد سعد الغامدي",
      submitterPhone: "0509876543",
      submitterEmail: "khalid@example.com",
      status: "مكتملة",
      createdAt: "2026-03-10T09:00:00Z",
      updatedAt: "2026-03-14T16:00:00Z",
      notes: ["تم إرسال فريق النظافة", "تم رفع النفايات وتنظيف المنطقة"],
    },
    {
      id: "4",
      trackingNumber: "BLD-2026-41234",
      subject: "حفرة خطيرة في الطريق",
      category: "أضرار الطرق",
      location: "شارع الأمير سلطان، قرب دوار الساعة",
      description: "حفرة كبيرة تشكل خطراً على السيارات والمشاة",
      submitterName: "عبدالله ناصر القحطاني",
      submitterPhone: "0512345678",
      submitterEmail: "abdullah@example.com",
      status: "قيد المعالجة",
      createdAt: "2026-03-14T11:00:00Z",
      updatedAt: "2026-03-15T09:00:00Z",
      notes: ["تم معاينة الموقع وجدولة أعمال الصيانة"],
      assignedTo: "قسم الطرق",
    },
  ];
}

function getSampleProjects(): Project[] {
  return [
    {
      id: "1",
      name: "تطوير شبكة الصرف الصحي",
      description: "مشروع تطوير وتوسعة شبكة الصرف الصحي في المناطق الشمالية",
      status: "قيد التنفيذ",
      progress: 65,
      startDate: "2025-06-01",
      endDate: "2026-12-31",
      budget: 5000000,
      spent: 3250000,
      department: "قسم البنية التحتية",
      location: "المنطقة الشمالية",
      manager: "م. سعد الحربي",
    },
    {
      id: "2",
      name: "إنشاء حديقة عامة جديدة",
      description: "إنشاء حديقة عامة مجهزة بملاعب الأطفال ومناطق الترفيه",
      status: "مخطط",
      progress: 15,
      startDate: "2026-04-01",
      endDate: "2026-10-31",
      budget: 2000000,
      spent: 300000,
      department: "قسم الحدائق والمساحات الخضراء",
      location: "حي النهضة",
      manager: "م. نورة الشمري",
    },
    {
      id: "3",
      name: "تحديث شبكة الإضاءة العامة",
      description: "استبدال أعمدة الإضاءة القديمة بأخرى موفرة للطاقة",
      status: "مكتمل",
      progress: 100,
      startDate: "2025-01-01",
      endDate: "2025-12-31",
      budget: 3500000,
      spent: 3400000,
      department: "قسم الكهرباء",
      location: "جميع أحياء المدينة",
      manager: "م. عمر الزهراني",
    },
    {
      id: "4",
      name: "رصف الطرق الداخلية",
      description: "إعادة رصف وتأهيل الطرق الداخلية في الأحياء السكنية",
      status: "قيد التنفيذ",
      progress: 40,
      startDate: "2026-01-15",
      endDate: "2026-08-31",
      budget: 8000000,
      spent: 3200000,
      department: "قسم الطرق",
      location: "الأحياء السكنية",
      manager: "م. يوسف العتيبي",
    },
  ];
}

function getSampleLetters(): Letter[] {
  return [
    {
      id: "1",
      number: "1/2026/م.ب.ك",
      subject: "طلب تخصيص ميزانية إضافية لمشروع الصرف الصحي",
      type: "صادر",
      from: "بلدية كلجبرين",
      to: "وزارة الشؤون البلدية",
      date: "2026-03-10",
      content: "نرفع لسعادتكم طلب تخصيص ميزانية إضافية لمشروع تطوير شبكة الصرف الصحي...",
      isRead: true,
      department: "قسم المالية",
    },
    {
      id: "2",
      number: "وز/2026/456",
      subject: "الموافقة على مشروع الحديقة العامة",
      type: "وارد",
      from: "وزارة الشؤون البلدية",
      to: "بلدية كلجبرين",
      date: "2026-03-12",
      content: "يسعدنا إبلاغكم بالموافقة على مشروع إنشاء الحديقة العامة الجديدة...",
      isRead: false,
      department: "رئاسة البلدية",
    },
    {
      id: "3",
      number: "2/2026/م.ب.ك",
      subject: "تعميم بشأن إجراءات السلامة في المشاريع",
      type: "داخلي",
      from: "رئيس البلدية",
      to: "جميع الأقسام",
      date: "2026-03-14",
      content: "تعميم بشأن ضرورة الالتزام بإجراءات السلامة في جميع مشاريع البلدية...",
      isRead: true,
      department: "رئاسة البلدية",
    },
    {
      id: "4",
      number: "بلد/2026/789",
      subject: "شكوى بشأن ضوضاء أعمال البناء",
      type: "وارد",
      from: "مجلس المنطقة",
      to: "بلدية كلجبرين",
      date: "2026-03-15",
      content: "تلقينا شكاوى من سكان حي الزهور بشأن ضوضاء أعمال البناء في ساعات متأخرة...",
      isRead: false,
      department: "قسم الشؤون الهندسية",
    },
  ];
}

function getSampleEmployees(): Employee[] {
  return [
    {
      id: "1",
      name: "محمد عبدالله الرشيد",
      position: "رئيس البلدية",
      department: "رئاسة البلدية",
      phone: "0501111111",
      email: "m.rashid@kaljibreen.gov",
      salary: 25000,
      joinDate: "2015-03-01",
      status: "نشط",
      nationalId: "1234567890",
    },
    {
      id: "2",
      name: "سارة أحمد المطيري",
      position: "مدير قسم الشكاوى",
      department: "قسم الشكاوى",
      phone: "0502222222",
      email: "s.mutairi@kaljibreen.gov",
      salary: 18000,
      joinDate: "2018-07-15",
      status: "نشط",
      nationalId: "2345678901",
    },
    {
      id: "3",
      name: "عمر خالد الدوسري",
      position: "مهندس مشاريع",
      department: "قسم البنية التحتية",
      phone: "0503333333",
      email: "o.dosari@kaljibreen.gov",
      salary: 15000,
      joinDate: "2020-01-10",
      status: "نشط",
      nationalId: "3456789012",
    },
    {
      id: "4",
      name: "نورة سعد العنزي",
      position: "محاسبة",
      department: "قسم المالية",
      phone: "0504444444",
      email: "n.anazi@kaljibreen.gov",
      salary: 12000,
      joinDate: "2019-09-01",
      status: "إجازة",
      nationalId: "4567890123",
    },
    {
      id: "5",
      name: "فيصل ناصر القرني",
      position: "فني كهرباء",
      department: "قسم الكهرباء",
      phone: "0505555555",
      email: "f.qarni@kaljibreen.gov",
      salary: 9000,
      joinDate: "2021-05-20",
      status: "نشط",
      nationalId: "5678901234",
    },
    {
      id: "6",
      name: "هند محمد البلوي",
      position: "سكرتيرة",
      department: "رئاسة البلدية",
      phone: "0506666666",
      email: "h.balawi@kaljibreen.gov",
      salary: 8000,
      joinDate: "2022-03-15",
      status: "نشط",
      nationalId: "6789012345",
    },
  ];
}
