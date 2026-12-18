import { _electron as electron, expect, test, type Page } from "@playwright/test";
import { randomUUID } from "node:crypto";
import { resolve } from "node:path";
import { DatabaseSync } from "node:sqlite";

async function start(directory: string) {
  const app = await electron.launch({
    args: [resolve("dist/desktop"), "--user-data-dir=" + directory],
    executablePath: resolve("node_modules/electron/dist/electron.exe"),
  });
  const page = await app.firstWindow();
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  expect(await app.evaluate(({ app }) => app.getPath("userData"))).toBe(directory);
  return { app, page };
}

async function shot(page: Page, name: string) {
  await page.evaluate(() => document.fonts.ready);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  await page.screenshot({ path: resolve("dist/preview/" + name + ".png"), fullPage: true, animations: "disabled" });
}

function button(page: Page, name: string) {
  return page.getByRole("button", { name, exact: true });
}

function field(page: Page, name: string) {
  return page.getByLabel(name, { exact: true });
}

function next(page: Page) {
  return button(page, "Продолжить").click();
}

const account = (name: string, label: string) => ({
  name, email: label + "@example.test", password: randomUUID(),
});

async function fillCredentials(page: Page, person: ReturnType<typeof account>) {
  await field(page, "Электронная почта").fill(person.email);
  await field(page, "Пароль").fill(person.password);
}

async function signup(page: Page, person: ReturnType<typeof account>) {
  await field(page, "Ваше имя").fill(person.name);
  await fillCredentials(page, person);
  await field(page, "Пароль").press("Enter");
}

async function login(page: Page, person: ReturnType<typeof account>) {
  await fillCredentials(page, person);
  await button(page, "Войти").click();
}

async function addEntry(page: Page, amount: string, text: string, expense = false) {
  await button(page, "Добавить операцию").click();
  await expect(field(page, "Сумма, ₽")).toBeFocused();
  if (expense) await button(page, "Расход").click();
  await field(page, "Описание").fill(text);
  await field(page, "Дата").fill("2026-12-17");
  await field(page, "Сумма, ₽").fill("0,003");
  await button(page, "Сохранить").click();
  await expect(page.getByRole("alert")).toBeVisible();
  await expect(field(page, "Описание")).toHaveValue(text);
  await field(page, "Сумма, ₽").fill(amount);
  await button(page, "Сохранить").click();
  await expect(page.getByRole("heading", { name: text })).toBeVisible();
}

test("Windows registration, joining, personal finances and team totals survive restart", async ({}, info) => {
  const data = info.outputPath("desktop-profile");
  const owner = account("Ирина Власова", "irina");
  const tutor = account("Антон Миронов", "anton");
  const { app, page } = await start(data);
  const errors: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  try {
    await page.emulateMedia({ colorScheme: "light", reducedMotion: "reduce" });
    await page.setViewportSize({ width: 1240, height: 800 });
    await expect(page.getByRole("heading", { name: "Создайте аккаунт" })).toBeVisible();
    await expect(page.locator("img")).toHaveJSProperty("complete", true);
    expect(await page.locator("img").evaluate(img => img instanceof HTMLImageElement && img.naturalWidth)).toBeGreaterThan(500);
    await shot(page, "registration");
    await page.keyboard.press("Tab");
    await expect(page.getByRole("radio", { name: "Репетитор" })).toBeFocused();
    await page.keyboard.press("Tab");
    await page.keyboard.press("Enter");
    await field(page, "Название команды").fill("Точная наука");
    await button(page, "Назад").click();
    await next(page);
    await expect(field(page, "Название команды")).toHaveValue("Точная наука");
    await shot(page, "team-choice");
    await next(page);
    await next(page);
    await expect(page.getByRole("alert")).toBeVisible();
    await field(page, "Добавить предмет").selectOption({ label: "Математика" });
    await expect(field(page, "Повышение успеваемости")).toBeChecked();
    await field(page, "Подготовка к ЕГЭ").check();
    await field(page, "Пометка").fill("Профильный уровень");
    await field(page, "Добавить предмет").selectOption({ label: "Физика" });
    await expect(field(page, "Повышение успеваемости")).toBeChecked();
    await expect(field(page, "Подготовка к ЕГЭ")).not.toBeChecked();
    await field(page, "Повышение успеваемости").uncheck();
    await field(page, "Подготовка к олимпиадам").check();
    await button(page, "Математика").click();
    await expect(field(page, "Пометка")).toHaveValue("Профильный уровень");
    await shot(page, "subjects");
    await next(page);
    await shot(page, "account");
    await signup(page, owner);
    await expect(page.getByRole("heading", { name: "Как добавить репетитора" })).toBeVisible();
    await expect(page.getByText("Администратор", { exact: true }).last()).toBeVisible();
    await button(page, "Скопировать код").click();
    await expect(page.getByRole("status")).toHaveText("Код скопирован");
    const code = await app.evaluate(({ clipboard }) => clipboard.readText());
    expect(code).toMatch(/^[A-Z2-9]{4}(-[A-Z2-9]{4}){2}$/);
    await expect(page.locator("code")).toHaveText(code);
    await shot(page, "owner");
    await button(page, "Переименовать команду").click();
    await field(page, "Название команды").press("Escape");
    await expect(button(page, "Переименовать команду")).toBeFocused();
    await button(page, "Переименовать команду").click();
    await field(page, "Название команды").fill("Лаборатория знаний");
    await field(page, "Название команды").press("Enter");
    await expect(page.locator("h1")).toHaveText("Лаборатория знаний");
    await button(page, "Финансы").click();
    await addEntry(page, "1250,50", "Индивидуальный урок");
    await button(page, "Выйти").click();
    await expect(page.locator("h1")).toHaveText("С возвращением!");
    await shot(page, "login");
    await button(page, "Зарегистрироваться").click();
    await page.setViewportSize({ width: 390, height: 844 });
    await page.emulateMedia({ colorScheme: "dark", reducedMotion: "reduce" });
    await shot(page, "registration-narrow");
    await next(page);
    await page.getByText("Присоединяюсь к команде", { exact: true }).click();
    await field(page, "Код приглашения").fill("ABCD-ABCD-ABCD");
    await next(page);
    await expect(page.getByRole("alert")).toContainText("Команда не найдена");
    await expect(field(page, "Код приглашения")).toHaveValue("ABCD-ABCD-ABCD");
    await shot(page, "join-error");
    await field(page, "Код приглашения").fill(code.toLowerCase().replaceAll("-", ""));
    await next(page);
    await field(page, "Добавить предмет").selectOption({ label: "Химия" });
    await field(page, "Подготовка к ОГЭ").check();
    await shot(page, "subjects-narrow");
    await next(page);
    await expect(page.getByText(/Репетитор команды/)).toContainText("Лаборатория знаний");
    await signup(page, owner);
    await expect(page.getByRole("alert")).toContainText("уже зарегистрирована");
    await expect(field(page, "Пароль")).toHaveValue(owner.password);
    await signup(page, tutor);
    await expect(page.locator("h1")).toHaveText("Лаборатория знаний");
    await expect(page.locator("code")).toHaveCount(0);
    await expect(button(page, "Переименовать команду")).toHaveCount(0);
    await expect(page.locator("article").filter({ hasText: tutor.name })).toContainText("Репетитор");
    await expect(page.locator("article").filter({ hasText: owner.name })).toContainText("Администратор");
    await expect(page.getByText("Математика")).toHaveCount(0);
    await expect(page.getByText(/Профильный уровень/)).toHaveCount(0);
    await expect(page.getByText(/Подготовка к ЕГЭ/)).toHaveCount(0);
    await expect(page.getByText("Химия")).toBeVisible();
    await shot(page, "member-narrow");
    await button(page, "Финансы").click();
    await expect(button(page, "Вся команда")).toHaveCount(0);
    await expect(page.getByText("Индивидуальный урок")).toHaveCount(0);
    await addEntry(page, "110.35", "Печать заданий", true);
    await shot(page, "finance-narrow");
    await button(page, "Мой профиль").click();
    await field(page, "Выполнение ДЗ").check();
    await button(page, "Сохранить").click();
    await expect(page.getByRole("status")).toHaveText("Изменения сохранены");
    await button(page, "Команда").click();
    await expect(page.getByText(/Выполнение ДЗ/)).toBeVisible();
    expect(errors).toEqual([]);
  } finally { await app.close(); }

  const nextRun = await start(data);
  try {
    const reopened = nextRun.page;
    await reopened.setViewportSize({ width: 1240, height: 800 });
    await reopened.emulateMedia({ colorScheme: "light" });
    await login(reopened, { ...owner, password: randomUUID() });
    await expect(reopened.getByRole("alert")).toContainText("Проверьте почту и пароль");
    await login(reopened, owner);
    await expect(reopened.locator("h1")).toHaveText("Лаборатория знаний");
    await expect(reopened.getByRole("heading", { name: "Как добавить репетитора" })).toHaveCount(0);
    await expect(reopened.getByText(/Выполнение ДЗ/)).toBeVisible();
    await expect(reopened.getByText(/Профильный уровень/)).toBeVisible();
    await shot(reopened, "team");
    await button(reopened, "Финансы").click();
    await expect(reopened.locator("article")).toHaveCount(1);
    await button(reopened, "Вся команда").click();
    await expect(reopened.locator("article")).toHaveCount(2);
    await expect(reopened.locator("dd").last()).toHaveText(/1\s140,15 ₽/);
    await expect(button(reopened, "Изменить операцию «Печать заданий»")).toHaveCount(0);
    await shot(reopened, "finance");
    await button(reopened, "Изменить операцию «Индивидуальный урок»").click();
    await field(reopened, "Сумма, ₽").fill("2350.65");
    await button(reopened, "Сохранить").click();
    await expect(reopened.locator("dd").last()).toHaveText(/2\s240,30 ₽/);
  } finally { await nextRun.app.close(); }
  const db = new DatabaseSync(resolve(data, "studiry.sqlite"), { readOnly: true });
  expect(db.prepare("SELECT role FROM account ORDER BY id").all()).toEqual([{ role: "admin" }, { role: "tutor" }]);
  expect(db.prepare("SELECT kopecks FROM entry ORDER BY authorId").all()).toEqual([{ kopecks: 235065 }, { kopecks: 11035 }]);
  db.close();
});

test("Business owner can teach only in their team and change teaching details", async ({}, info) => {
  const { app, page } = await start(info.outputPath("business-profile"));
  const owner = account("Юлия Рощина", "julia");
  try {
    await page.emulateMedia({ colorScheme: "dark", reducedMotion: "reduce" });
    await page.setViewportSize({ width: 1366, height: 768 });
    await page.keyboard.press("Tab");
    await page.keyboard.press("ArrowDown");
    await expect(page.getByRole("radio", { name: "Предприниматель" })).toBeChecked();
    await next(page);
    await expect(field(page, "Код приглашения")).toHaveCount(0);
    await field(page, "Название команды").fill("Лингва");
    await field(page, "Направление работы").fill("Иностранные языки");
    await field(page, "Я тоже веду занятия").check();
    await shot(page, "business");
    await next(page);
    await field(page, "Добавить предмет").selectOption({ label: "Другой предмет…" });
    await field(page, "Название предмета").fill("Итальянский язык");
    await field(page, "Название предмета").press("Enter");
    await expect(field(page, "Повышение успеваемости")).toBeChecked();
    await field(page, "Выполнение ДЗ").check();
    await next(page);
    await field(page, "Ваше имя").fill(owner.name);
    await fillCredentials(page, owner);
    await button(page, "Показать пароль").click();
    await expect(field(page, "Пароль")).toHaveAttribute("type", "text");
    await button(page, "Скрыть пароль").click();
    await button(page, "Назад").click();
    await expect(field(page, "Выполнение ДЗ")).toBeChecked();
    await next(page);
    await expect(field(page, "Ваше имя")).toHaveValue(owner.name);
    await expect(field(page, "Пароль")).toHaveAttribute("type", "password");
    await button(page, "Создать аккаунт").click();
    await expect(page.getByText("Итальянский язык")).toBeVisible();
    await expect(page.getByText("Иностранные языки")).toBeVisible();
    await expect(page.getByRole("heading", { name: "Как добавить репетитора" })).toBeVisible();
    await button(page, "Мой профиль").click();
    await expect(page.getByText(/Предприниматель · Администратор/)).toBeVisible();
    await shot(page, "profile");
    await button(page, "Убрать предмет «Итальянский язык»").click();
    await button(page, "Сохранить").click();
    await expect(page.getByRole("status")).toHaveText("Изменения сохранены");
    await button(page, "Команда").click();
    await expect(page.getByText("Итальянский язык")).toHaveCount(0);
    await button(page, "Выйти").click();
    await button(page, "Зарегистрироваться").click();
    await page.getByText("Предприниматель", { exact: true }).click();
    await next(page);
    await field(page, "Название команды").fill("Б".repeat(80));
    await field(page, "Направление работы").fill("Я".repeat(100));
    await next(page);
    await signup(page, account("Анна", "anna"));
    await expect(page.locator("h1")).toHaveText("Б".repeat(80));
    await expect(page.getByText("Лингва")).toHaveCount(0);
    await page.setViewportSize({ width: 360, height: 640 });
    await shot(page, "long-team");
    await button(page, "Финансы").click();
    await addEntry(page, "999999999,99", "Р".repeat(160));
    await shot(page, "long-amount");
    await button(page, "Добавить операцию").click();
    await field(page, "Сумма, ₽").fill("0,01");
    await field(page, "Дата").fill("2026-01-01");
    await button(page, "Сохранить").click();
    await expect(page.locator("dd").last()).toHaveText(/1\s000\s000\s000 ₽/);
    await field(page, "Период").selectOption("2026-01");
    await expect(page.locator("dd").last()).toHaveText("0,01 ₽");
    await expect(page.locator("article")).toHaveCount(1);
  } finally { await app.close(); }
});
