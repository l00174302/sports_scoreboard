import { renderToString } from "react-dom/server";
import { expect, it } from "vitest";
import DefaultPage from "./defaultpage";

it("renders the default page with its routes table", () => {
  const html = renderToString(<DefaultPage />);
    console.log(html);
  expect(html).toContain("Routes");
  expect(html).toContain("/teams");
});
