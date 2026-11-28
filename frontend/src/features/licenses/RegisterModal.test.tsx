import { render, screen } from "@testing-library/react";
import RegisterModal from "./RegisterModal";

const setup = (error: string | null) =>
  render(
    <RegisterModal
      open
      category=""
      version=""
      keys={["", "", "", "", ""]}
      versionOptions={{ Windows: ["Windows 11 Pro"] }}
      isKeyComplete={false}
      onCategoryChange={vi.fn()}
      onVersionChange={vi.fn()}
      onKeyChange={vi.fn()}
      onKeyDown={vi.fn()}
      onKeyPaste={vi.fn()}
      inputRefs={{ current: [] }}
      onSubmit={vi.fn()}
      onClose={vi.fn()}
      error={error}
    />,
  );

describe("RegisterModal", () => {
  it("등록 실패 문구를 모달 안에 보여준다", () => {
    setup("이미 등록된 라이선스 키입니다.");
    expect(screen.getByRole("alert")).toHaveTextContent("이미 등록된 라이선스 키입니다.");
  });

  it("실패 문구가 없으면 아무것도 보여주지 않는다", () => {
    setup(null);
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });
});
