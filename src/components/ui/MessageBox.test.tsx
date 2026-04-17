import { render, screen } from "@testing-library/react"
import MessageBox from "./MessageBox"


describe("Custom MessageBox Test",()=>{
    it("Title verisi geçiyor mu testi",()=>{
        render(<MessageBox title="test-title"/>)

        expect(screen.getByRole("heading",{name:"test-title"})).toBeInTheDocument();
    });
    it ("Message verisi geçiyor mu ?", ()=>{
        render(<MessageBox message="test-message"/>);
        expect(screen.getByTestId("messagebox-message")).toBeInTheDocument();
    })
})