const request = require("supertest");
const app = require("./app");

describe("Test the main route", () => {
  it("should return a 200 status code", async () => {
    const response = await request(app).get("/");
    expect(response.statusCode).toBe(200);
    expect(response.body.message).toBe("Hello World");
  });
});