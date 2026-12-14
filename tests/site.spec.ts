import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { mkdir } from "node:fs/promises";
const pages=["/","/machines","/accessories","/machines/mini-wall","/about","/contact","/support","/support-guide","/faq","/privacy-policy","/terms"];
async function fillSupport(page:Page){
 await page.getByLabel("Your name",{exact:true}).fill("Test Person");
 await page.getByLabel("Email (or provide a phone number)",{exact:true}).fill("person@example.test");
 await page.getByLabel("Machine location",{exact:true}).fill("Test location");
 await page.getByLabel("What do you need help with?").selectOption("Product not dispensed");
 await page.getByLabel("Date and local time of issue").fill("2026-12-01T12:00");
 await page.getByLabel("Describe the issue").fill("The selected item did not dispense.");
 await page.getByRole("checkbox").check();
}
test("pages have unique metadata, valid status, and staging protection",async({page,request})=>{
 const titles=new Set<string>();
 for(const path of pages){const response=await page.goto(path);expect(response?.status(),path).toBe(200);await expect(page.locator("h1")).toHaveCount(1);titles.add(await page.title());await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content",/noindex/);expect(new URL((await page.locator('link[rel="canonical"]').getAttribute("href"))!).pathname).toBe(path);}
 expect(titles.size).toBe(pages.length);
 expect(await(await request.get("/robots.txt")).text()).toContain("Disallow: /");
 expect((await request.get("/sitemap.xml")).status()).toBe(200);
 for(const path of ["/machines/not-a-real-machine","/products","/industries","/service-areas","/vending-solutions","/vending-solutions/snack-vending","/not-a-real-page"])expect((await request.get(path)).status(),path).toBe(404);
 expect((await request.post("/api/inquiries",{data:{}})).status()).toBe(410);
});
test("machine catalogue filters, searches, sorts, and resets",async({page})=>{
 await page.goto("/");await expect(page.locator(".machine-card")).toHaveCount(10);
 await expect(page.locator("h1")).toContainText("Vending Machines");
 await expect(page.locator(".catalog-hero-copy")).toContainText("Rockstar Vending sells wall-mounted and freestanding vending machines");
 await expect(page.getByRole("link",{name:"Enquire about Mini Wall",exact:true})).toHaveAttribute("href","/contact?model=mini-wall");
 await page.getByLabel("Equipment type").selectOption("Wall-mounted");await expect(page.locator(".machine-card")).toHaveCount(4);
 await page.getByLabel("Equipment type").selectOption("Accessories");await expect(page.locator(".machine-card")).toHaveCount(4);
 await page.getByLabel("Sort by",{exact:true}).selectOption("az");await expect(page.locator(".machine-card-title").first()).toContainText("Custom Machine Wrap");
 await page.getByLabel("Search equipment").fill("scanner");await expect(page.locator(".machine-card")).toHaveCount(1);await expect(page.locator(".machine-card-title")).toContainText("ID Scanner");
 await page.getByLabel("Search equipment").fill("no-such-model");await expect(page.getByText("No matching equipment")).toBeVisible();
 await page.getByRole("button",{name:"Show all equipment"}).click();await expect(page.locator(".machine-card")).toHaveCount(10);
 expect(await page.locator("main").innerText()).not.toMatch(/\$\s?\d|Starting price|Buy now/);
});
test("machine details, image views, and selected enquiry work",async({page})=>{
 await page.goto("/");await page.getByRole("link",{name:"View Mini Wall details",exact:true}).click();
 await expect(page).toHaveURL(/\/machines\/mini-wall$/);await expect(page.locator("h1")).toHaveText("Mini Wall");
 await page.getByRole("button",{name:"Show detail view"}).click();await expect(page.getByRole("img",{name:"Mini Wall, detail view"})).toBeVisible();
 await page.getByRole("link",{name:"Enquire about this machine"}).click();await expect(page.getByLabel("Machine or accessory")).toHaveValue("mini-wall");
 await expect(page.getByRole("link",{name:"Open Instagram"})).toHaveAttribute("href","https://www.instagram.com/rockstarvending/");
 await expect(page.locator(".inquiry-feedback")).toContainText("only sent when you send it on Instagram");
});
test("every machine detail page and image is available without displayed prices",async({page,request})=>{
 for(const slug of ["mini-wall","slim-wall","mega-wall","slim-tower","weather-wall","pouch-stacker","pedestal-stand","machine-wrap","tin-lifter","id-scanner"]){
  expect((await page.goto(`/machines/${slug}`))?.status()).toBe(200);await expect(page.locator("h1")).toHaveCount(1);
  expect(await page.locator("main").innerText()).not.toMatch(/\$\s?\d/);
  expect((await request.get(`/images/machines/${slug}.webp`)).status()).toBe(200);
 }
});
test("mobile navigation locks scrolling, restores focus, and navigates",async({page})=>{
 await page.setViewportSize({width:390,height:844});await page.goto("/");
 const button=page.getByRole("button",{name:"Open menu"});await button.click();
 const dialog=page.getByRole("dialog",{name:"Navigation",exact:true});await expect(dialog).toBeVisible();
 expect(await page.evaluate(()=>document.body.style.overflow)).toBe("hidden");
 await page.keyboard.press("Escape");await expect(dialog).not.toBeVisible();await expect(button).toBeFocused();
 expect(await page.evaluate(()=>document.body.style.overflow)).not.toBe("hidden");
 await button.click();await dialog.getByRole("link",{name:"About",exact:true}).click();await expect(page).toHaveURL(/\/about$/);await expect(dialog).not.toBeVisible();
});
test("support QR identifier and client validation preserve data",async({page})=>{
 await page.goto("/support?machine=TEST-ONLY-QR");
 await expect(page.getByLabel("Machine identifier (if available)")).toHaveValue("TEST-ONLY-QR");
 await page.getByRole("button",{name:"Send support request",exact:true}).click();
 await expect(page.getByText("Name is required.")).toBeVisible();
 await fillSupport(page);await page.getByLabel("Email (or provide a phone number)",{exact:true}).fill("");
 await page.getByRole("button",{name:"Send support request",exact:true}).click();
 await expect(page.getByText("Add an email address or phone number so we can reply.")).toBeVisible();
 await page.getByLabel("Email (or provide a phone number)",{exact:true}).fill("person@example.test");await page.getByLabel("Describe the issue").fill("Card number 4111 1111 1111 1111");
 await page.getByRole("button",{name:"Send support request",exact:true}).click();
 await expect(page.getByText("Please remove card numbers or banking details.")).toBeVisible();
 await expect(page.getByLabel("Your name",{exact:true})).toHaveValue("Test Person");
});
test("unconfigured support never shows success",async({page})=>{
 await page.goto("/support");await fillSupport(page);
 // Respect the real endpoint's 1.5-second minimum form-completion window.
 await page.waitForTimeout(1600);
 await page.getByRole("button",{name:"Send support request",exact:true}).click();
 await expect(page.locator(".support-form")).toContainText("Your request has not been sent.");
 await expect(page.locator(".form-success")).toHaveCount(0);
});
test("accepted support response displays reference exactly once",async({page})=>{
 let calls=0;await page.route("**/api/support",async route=>{calls++;await route.fulfill({status:200,contentType:"application/json",body:JSON.stringify({ok:true,reference:"RV-BROWSER-TEST-ONLY"})});});
 await page.goto("/support");await fillSupport(page);await page.getByRole("button",{name:"Send support request",exact:true}).click();
 await expect(page.locator(".form-success")).toContainText("RV-BROWSER-TEST-ONLY");expect(calls).toBe(1);
});
test("network failure is honest and retry preserves the submission identifier",async({page})=>{
 const ids:string[]=[];let calls=0;
 await page.route("**/api/support",async route=>{calls++;const body=route.request().postData()||"";const match=body.match(/"requestId":"([^"]+)"/);if(match)ids.push(match[1]);if(calls===1)await route.abort();else await route.fulfill({status:200,contentType:"application/json",body:JSON.stringify({ok:true,reference:"RV-RETRY-TEST"})});});
 await page.goto("/support");await fillSupport(page);await page.getByRole("button",{name:"Send support request",exact:true}).click();
 await expect(page.locator(".support-form .form-alert[role='alert']")).toContainText("We couldn’t confirm delivery");
 await page.getByRole("button",{name:"Send support request",exact:true}).click();await expect(page.locator(".form-success")).toContainText("RV-RETRY-TEST");expect(ids.length).toBe(2);expect(ids[0]).toBe(ids[1]);
});
test("attachment picker rejects unsupported files",async({page})=>{
 await page.goto("/support");await page.getByLabel("Photo (optional)").setInputFiles({name:"bad.txt",mimeType:"text/plain",buffer:Buffer.from("bad")});
 await expect(page.getByText("Choose a JPG, PNG, or WebP under 4 MB.")).toBeVisible();
});
test("FAQ keyboard controls and essential cookie preferences work",async({page})=>{
 await page.goto("/faq");const summary=page.locator("summary").first();await summary.focus();await page.keyboard.press("Enter");await expect(page.locator("details").first()).toHaveAttribute("open","");
 await page.getByRole("button",{name:"Cookie preferences"}).click();await expect(page.getByRole("complementary",{name:"Cookie preferences"})).toBeVisible();await page.getByRole("button",{name:"Essential only"}).click();expect(await page.evaluate(()=>localStorage.getItem("rv-consent"))).toBe("essential");
});
test("all required responsive widths have no horizontal overflow",async({page})=>{
 for(const width of [320,375,390,430,768,1024,1280,1440,1920]){await page.setViewportSize({width,height:900});await page.goto("/");await page.evaluate(()=>document.fonts.ready);const size=await page.evaluate(()=>({scroll:document.documentElement.scrollWidth,client:document.documentElement.clientWidth}));expect(size.scroll,"Overflow at "+width).toBeLessThanOrEqual(size.client+1);}
 await page.setViewportSize({width:320,height:800});await page.goto("/support");expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(321);
});
test("internal links and images resolve with no page errors",async({page,request})=>{
 const errors:string[]=[];page.on("pageerror",error=>errors.push(error.message));await page.goto("/");
 for(const image of await page.locator("img:visible").all()){await image.scrollIntoViewIfNeeded();await image.evaluate(node=>(node as HTMLImageElement).decode());}
 const broken=await page.locator("img:visible").evaluateAll(images=>(images as HTMLImageElement[]).filter(image=>!image.complete||image.naturalWidth===0).map(image=>image.src));expect(broken).toEqual([]);
 const links=[...new Set(await page.locator('a[href^="/"]').evaluateAll(links=>links.map(link=>new URL((link as HTMLAnchorElement).href).pathname)))];for(const path of links)expect((await request.get(path)).status(),path).toBe(200);
 expect(errors).toEqual([]);expect(await page.locator('script[src*="facebook"],script[src*="googletagmanager"]').count()).toBe(0);
});
test("automated accessibility checks",async({page})=>{
 for(const path of ["/","/machines/mini-wall","/contact?model=mini-wall","/support","/faq"]){await page.goto(path);const result=await new AxeBuilder({page}).withTags(["wcag2a","wcag2aa","wcag21aa","wcag22aa"]).analyze();expect(result.violations,path+": "+JSON.stringify(result.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)})))).toEqual([]);}
});
test("capture desktop and mobile screens with reduced motion",async({page})=>{
 await mkdir("docs/screenshots",{recursive:true});await page.emulateMedia({reducedMotion:"reduce"});
 await page.setViewportSize({width:1440,height:1000});await page.goto("/");await page.evaluate(()=>document.fonts.ready);await page.screenshot({path:"docs/screenshots/home-desktop.png",fullPage:true});await page.screenshot({path:"docs/screenshots/hero-desktop.png"});
 await page.setViewportSize({width:390,height:844});await page.goto("/");await page.screenshot({path:"docs/screenshots/home-mobile.png",fullPage:true});await page.screenshot({path:"docs/screenshots/hero-mobile.png"});
 await page.goto("/support");await page.screenshot({path:"docs/screenshots/support-mobile.png",fullPage:true});
});
