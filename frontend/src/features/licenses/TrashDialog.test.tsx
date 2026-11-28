import { render, screen } from "@testing-library/react";
import TrashDialog from "./TrashDialog";
import { getDeletedItems, getPurgedKeys } from "../../api/items";

// 서버 호출만 가짜로 바꾸고, 오류 메시지를 꺼내는 getErrorMessage 등은 실제 코드를 쓴다.
vi.mock("../../api/items", async (importOriginal) => ({
  ...(await importOriginal<typeof import("../../api/items")>()),
  getDeletedItems: vi.fn(),
  getPurgedKeys: vi.fn(),
}));

describe("TrashDialog", () => {
  it("휴지통 조회에 실패하면 '비어 있습니다' 대신 오류와 다시 시도 버튼을 보여준다", async () => {
    vi.mocked(getDeletedItems).mockRejectedValue(new Error("network"));
    vi.mocked(getPurgedKeys).mockRejectedValue(new Error("network"));

    render(<TrashDialog open onClose={vi.fn()} onRestored={vi.fn()} />);

    expect(await screen.findByText("휴지통을 불러오지 못했습니다.")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "다시 시도" })).toBeInTheDocument();
    expect(screen.queryByText("휴지통이 비어 있습니다.")).not.toBeInTheDocument();
  });
});
