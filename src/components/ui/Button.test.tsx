import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import CustomButton from "./Button";

describe("CustomButton", () => {
  it("renders the given label", () => {
    render(<CustomButton>Save</CustomButton>);
    expect(screen.getByTestId("custom-button")).toHaveTextContent("Save")
  });

  it("Loading çalışması", () => {
    render(<CustomButton isLoading={true}>Test</CustomButton>);
    expect(screen.getByTestId("custom-button")).toHaveTextContent("Loading...")
  });

  it("onclick test", () => {

    //onclick içine bir fonksiyon koyuyoruz.
    const handleClick = vi.fn();
    render(<CustomButton onClick={handleClick}>Test</CustomButton>);
    const button = screen.getByTestId("custom-button");

    //buton tıklama işlemi
    fireEvent.click(button);
    expect(handleClick).toHaveBeenCalledOnce();

  });

});
