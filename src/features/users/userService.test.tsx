import { getUser } from "./userService";


describe("User Service", () => {

    //testlerin oluşturduğu mockların birbirini etkilememesi için temizlik yapılıyor.
    beforeEach(() => {
        vi.restoreAllMocks();
    });


    it("GetUser Doğru id ile çağırıldımı", async () => {
        const fakeRequest =
        {
            id: 12,
            name: "testName",
            email: "test@test.com"
        };
        vi.spyOn(globalThis, "fetch").mockResolvedValue({
            ok: true,
            json: async () => fakeRequest,
        } as Response);

        const result = await getUser(12);

        expect(fetch).toHaveBeenCalledWith(
            "https://jsonplaceholder.typicode.com/users/12"
        );

        expect(result).toEqual(fakeRequest);
    })
})