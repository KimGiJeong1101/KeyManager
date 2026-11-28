import { escapeCsvCell, exportFileDate, toCsv } from "./csv";

describe("escapeCsvCell", () => {
  it("일반 값은 그대로, null/undefined는 빈 칸", () => {
    expect(escapeCsvCell("ABCDE-12345")).toBe("ABCDE-12345");
    expect(escapeCsvCell(42)).toBe("42");
    expect(escapeCsvCell(null)).toBe("");
    expect(escapeCsvCell(undefined)).toBe("");
  });

  it("쉼표/따옴표/줄바꿈이 있으면 따옴표로 감싼다", () => {
    expect(escapeCsvCell("홍길동, 김철수")).toBe('"홍길동, 김철수"');
    expect(escapeCsvCell('그 "키"')).toBe('"그 ""키"""');
    expect(escapeCsvCell("a\nb")).toBe('"a\nb"');
  });

  it("수식으로 해석될 수 있는 값은 '를 붙여 CSV 인젝션을 막는다", () => {
    expect(escapeCsvCell("=1+1")).toBe("'=1+1");
    expect(escapeCsvCell("+82")).toBe("'+82");
    expect(escapeCsvCell("@SUM(A1)")).toBe("'@SUM(A1)");
    expect(escapeCsvCell("-x")).toBe("'-x");
  });
});

describe("toCsv", () => {
  it("BOM + CRLF로 헤더와 행을 만든다", () => {
    expect(toCsv(["a", "b"], [["1", null]])).toBe("\uFEFFa,b\r\n1,\r\n");
  });
});

describe("exportFileDate", () => {
  it("\uD55C\uAD6D \uC2DC\uAC04 \uAE30\uC900 \uB0A0\uC9DC\uB97C \uC4F4\uB2E4 (UTC\uB85C\uB294 \uC544\uC9C1 \uC804\uB0A0\uC778 \uC624\uC804 9\uC2DC \uC804\uC5D0\uB3C4)", () => {
    // \uD55C\uAD6D \uC2DC\uAC04 2026-03-01 08:30 = UTC 2026-02-28 23:30
    expect(exportFileDate(new Date("2026-02-28T23:30:00Z"))).toBe("20260301");
    // \uD55C\uAD6D \uC2DC\uAC04 2026-03-01 23:59 = UTC 2026-03-01 14:59
    expect(exportFileDate(new Date("2026-03-01T14:59:00Z"))).toBe("20260301");
  });
});
