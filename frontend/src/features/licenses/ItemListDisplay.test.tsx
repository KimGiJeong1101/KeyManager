import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ItemListDisplay from "./ItemListDisplay";

const setup = (overrides: Partial<React.ComponentProps<typeof ItemListDisplay>> = {}) => {
  const onRetry = vi.fn();
  render(
    <ItemListDisplay
      items={[]}
      isLoading={false}
      deleteItem={vi.fn()}
      isFiltering={false}
      onResetFilters={vi.fn()}
      onOpenRegister={vi.fn()}
      onShowHistory={vi.fn()}
      onEdit={vi.fn()}
      loadError={null}
      onRetry={onRetry}
      {...overrides}
    />,
  );
  return { onRetry };
};

describe("ItemListDisplay", () => {
  it("조회에 실패하면 '등록된 라이선스가 없습니다' 대신 오류와 다시 시도 버튼을 보여준다", async () => {
    const user = userEvent.setup();
    const { onRetry } = setup({ loadError: "목록을 불러오지 못했습니다." });

    expect(screen.getByText("목록을 불러오지 못했습니다.")).toBeInTheDocument();
    expect(screen.queryByText("등록된 라이선스가 없습니다.")).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "다시 시도" }));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });

  it("조회에 성공했는데 0건이면 기존처럼 빈 상태를 보여준다", () => {
    setup();
    expect(screen.getByText("등록된 라이선스가 없습니다.")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "다시 시도" })).not.toBeInTheDocument();
  });
});
