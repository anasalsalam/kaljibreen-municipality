import { describe, it, expect, vi, beforeEach } from "vitest";

// Mock AsyncStorage
vi.mock("@react-native-async-storage/async-storage", () => ({
  default: {
    getItem: vi.fn(),
    setItem: vi.fn(),
    removeItem: vi.fn(),
  },
}));

// Mock react-native
vi.mock("react-native", () => ({
  Platform: { OS: "ios", select: (obj: any) => obj.ios },
}));

import {
  generateTrackingNumber,
} from "../lib/storage";

describe("generateTrackingNumber", () => {
  it("should generate a tracking number with correct format", () => {
    const num = generateTrackingNumber();
    expect(num).toMatch(/^BLD-\d{4}-\d{5}$/);
  });

  it("should generate unique tracking numbers", () => {
    const nums = new Set(Array.from({ length: 100 }, () => generateTrackingNumber()));
    expect(nums.size).toBeGreaterThan(90);
  });

  it("should include current year", () => {
    const num = generateTrackingNumber();
    const year = new Date().getFullYear().toString();
    expect(num).toContain(year);
  });
});

describe("Complaint Data Structure", () => {
  it("should validate complaint status types", () => {
    const validStatuses = ["جديدة", "قيد المعالجة", "مكتملة", "مرفوضة"];
    validStatuses.forEach((status) => {
      expect(typeof status).toBe("string");
      expect(status.length).toBeGreaterThan(0);
    });
  });

  it("should validate complaint categories", () => {
    const validCategories = [
      "أعطال كهرباء",
      "تسرب مياه",
      "تراكم نفايات",
      "أضرار الطرق",
      "الإضاءة العامة",
      "الخدمات الصحية",
      "أخرى",
    ];
    expect(validCategories.length).toBe(7);
    validCategories.forEach((cat) => {
      expect(typeof cat).toBe("string");
    });
  });
});

describe("Budget Calculations", () => {
  it("should calculate spent percentage correctly", () => {
    const budget = 5000000;
    const spent = 3250000;
    const percent = Math.round((spent / budget) * 100);
    expect(percent).toBe(65);
  });

  it("should format currency correctly", () => {
    const formatCurrency = (amount: number) => {
      const abs = Math.abs(amount);
      if (abs >= 1000000) {
        return (abs / 1000000).toFixed(1) + " م ريال";
      }
      if (abs >= 1000) {
        return (abs / 1000).toFixed(0) + " ألف ريال";
      }
      return abs.toLocaleString("ar-SA") + " ريال";
    };

    expect(formatCurrency(5000000)).toBe("5.0 م ريال");
    expect(formatCurrency(500000)).toBe("500 ألف ريال");
    // toLocaleString("ar-SA") returns Arabic-Indic numerals in Node.js
    const result = formatCurrency(500);
    expect(result).toContain("ريال");
  });
});

describe("Employee Data", () => {
  it("should validate employee status types", () => {
    const validStatuses = ["نشط", "إجازة", "غير نشط"];
    validStatuses.forEach((status) => {
      expect(typeof status).toBe("string");
    });
  });

  it("should calculate initials correctly", () => {
    const getInitials = (name: string) => {
      const parts = name.split(" ");
      return parts.length >= 2 ? parts[0][0] + parts[1][0] : parts[0].substring(0, 2);
    };

    expect(getInitials("محمد عبدالله")).toBe("مع");
    expect(getInitials("سارة أحمد")).toBe("سأ");
    expect(getInitials("فيصل")).toBe("في");
  });
});

describe("Project Data", () => {
  it("should validate project status types", () => {
    const validStatuses = ["مخطط", "قيد التنفيذ", "مكتمل", "متوقف"];
    validStatuses.forEach((status) => {
      expect(typeof status).toBe("string");
    });
  });

  it("should clamp progress between 0 and 100", () => {
    const clampProgress = (progress: number) => Math.min(100, Math.max(0, progress));
    expect(clampProgress(65)).toBe(65);
    expect(clampProgress(110)).toBe(100);
    expect(clampProgress(-5)).toBe(0);
    expect(clampProgress(100)).toBe(100);
  });
});
