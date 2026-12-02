import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { QueryClientProvider } from "@tanstack/react-query";
import { api } from "@/api/client";
import { queryClient } from "@/api/query-client";
import { useProfile } from "./use-profile";
import { useEditProfile } from "./use-edit-profile";
import { selectProfile } from "@/utils/select-profile";

vi.mock("@/api/client", () => ({
  api: {
    get: vi.fn(),
    patch: vi.fn(),
    post: vi.fn(),
    delete: vi.fn(),
  },
}));

const customer = {
  id: "cust-1",
  profile_type: "customer",
  first_name: "Old",
  last_name: "Name",
  phone: "+7000",
  company_name: null,
  created_at: "2024-01-01",
};

function TestComponent() {
  const { data: profile } = useProfile({
    select: selectProfile,
  });
  const { mutate } = useEditProfile(profile?.id);

  if (!profile) return <p>loading</p>;

  return (
    <div>
      <p data-testid="name">{profile.first_name}</p>
      <button
        onClick={() =>
          mutate({
            first_name: "New",
            last_name: "Name",
            phone: "+7000",
            company_name: "",
          })
        }
      >
        save
      </button>
    </div>
  );
}

const renderTest = () =>
  render(
    <QueryClientProvider client={queryClient}>
      <TestComponent />
    </QueryClientProvider>,
  );

describe("useEditProfile", () => {
  beforeEach(() => {
    queryClient.clear();
    vi.clearAllMocks();
    vi.mocked(api.get).mockResolvedValue({ data: [customer] });
    vi.mocked(api.patch).mockResolvedValue({
      data: { ...customer, first_name: "New" },
    });
  });

  it("обновляет UI после сохранения, без повторного GET", async () => {
    const user = userEvent.setup();
    renderTest();

    expect(await screen.findByTestId("name")).toHaveTextContent(
      "Old",
    );

    await user.click(
      screen.getByRole("button", { name: "save" }),
    );

    await waitFor(() =>
      expect(screen.getByTestId("name")).toHaveTextContent(
        "New",
      ),
    );

    expect(api.get).toHaveBeenCalledTimes(1);
  });
});
