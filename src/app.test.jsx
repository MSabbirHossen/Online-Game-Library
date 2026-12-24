import { cleanup, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { afterEach, beforeEach, expect, test, vi } from "vitest";

const firebase = vi.hoisted(() => ({ user: null }));

vi.mock("./lib/firebase", () => ({ auth: {} }));
vi.mock("firebase/auth", () => ({
  onAuthStateChanged: (_auth, callback) => {
    callback(firebase.user);
    return () => {};
  },
  signInWithEmailAndPassword: vi.fn(() => Promise.reject({ code: "auth/invalid-credential" })),
  createUserWithEmailAndPassword: vi.fn(),
  updateProfile: vi.fn(() => Promise.reject(new Error("offline"))),
  sendEmailVerification: vi.fn(() => Promise.resolve()),
  GoogleAuthProvider: class {},
}));

const { default: App } = await import("./App");
const {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  updateProfile,
  sendEmailVerification,
} = await import("firebase/auth");

const open = (path) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  );

beforeEach(() => {
  localStorage.clear();
  firebase.user = null;
  window.scrollTo = vi.fn();
});
afterEach(cleanup);

test("searching games narrows the list and can be cleared", async () => {
  open("/explore");
  await userEvent.type(await screen.findByLabelText("Search"), "supercell");
  expect(screen.getByText("3 games")).toBeTruthy();
  await userEvent.type(screen.getByLabelText("Search"), "zzz");
  await userEvent.click(screen.getByRole("button", { name: "Clear search and filters" }));
  expect(screen.getByText("22 games")).toBeTruthy();
});

test("a type in the address filters the list, and an unknown one is ignored", async () => {
  open("/explore?type=Racing");
  expect(await screen.findByText("3 games")).toBeTruthy();
  cleanup();
  open("/explore?type=Nope");
  expect(await screen.findByText("22 games")).toBeTruthy();
});

test("a game can be saved to the shelf without an account", async () => {
  open("/game/7");
  await userEvent.click(await screen.findByRole("button", { name: "Save to my shelf" }));
  await userEvent.click(within(screen.getByRole("navigation", { name: "Footer" })).getByText("My shelf"));
  expect(await screen.findByRole("heading", { name: "Minecraft" })).toBeTruthy();
});

test("corrupt saved data does not break the shelf", async () => {
  localStorage.setItem("gamehub:shelf", "{oops");
  open("/shelf");
  expect(await screen.findByText(/Nothing here yet/)).toBeTruthy();
});

test("unknown games and pages show the not found page", async () => {
  open("/game/999");
  expect(await screen.findByRole("heading", { name: "Nothing on this shelf" })).toBeTruthy();
  expect(document.title).toContain("not found");
});

test("the profile asks guests to log in", async () => {
  open("/my-profile");
  expect(await screen.findByRole("heading", { name: "Log in" })).toBeTruthy();
});

test("a failed log in shows a readable message", async () => {
  open("/login");
  await userEvent.type(await screen.findByLabelText("Email"), "a@example.com");
  await userEvent.type(screen.getByLabelText("Password"), "wrong");
  await userEvent.click(screen.getByRole("button", { name: "Log in" }));
  await waitFor(() => expect(signInWithEmailAndPassword).toHaveBeenCalled());
  expect(await screen.findByText(/don't match/)).toBeTruthy();
});

test("a weak password is stopped before reaching Firebase", async () => {
  open("/register");
  await userEvent.type(await screen.findByLabelText("Name"), "Sam");
  await userEvent.type(screen.getByLabelText("Email"), "a@example.com");
  await userEvent.type(screen.getByLabelText("Password"), "short");
  await userEvent.click(screen.getByRole("button", { name: "Create account" }));
  expect(screen.getByText(/missing something/)).toBeTruthy();
  expect(createUserWithEmailAndPassword).not.toHaveBeenCalled();
});

test("an unconfirmed account is not shown as confirmed", async () => {
  firebase.user = {
    uid: "1",
    displayName: "Sam",
    email: "a@example.com",
    emailVerified: false,
    metadata: { creationTime: "2026-01-01" },
    providerData: [{ providerId: "password" }],
  };
  open("/my-profile");
  expect(await screen.findByRole("heading", { name: "Confirm your email" })).toBeTruthy();
});

test("sign-up sends a text photo link and still emails a confirmation if saving the name fails", async () => {
  vi.spyOn(console, "error").mockImplementation(() => {});
  createUserWithEmailAndPassword.mockResolvedValueOnce({ user: {} });
  open("/register");
  await userEvent.type(await screen.findByLabelText("Name"), "Sam");
  await userEvent.type(screen.getByLabelText("Email"), "a@example.com");
  await userEvent.type(screen.getByLabelText("Password"), "Longenough");
  await userEvent.click(screen.getByRole("button", { name: "Create account" }));
  expect(await screen.findByText(/Open your profile to finish/)).toBeTruthy();
  // Firebase rejects null here, so an empty link has to be an empty string.
  expect(updateProfile.mock.calls[0][1]).toEqual({ displayName: "Sam", photoURL: "" });
  expect(sendEmailVerification).toHaveBeenCalled();
});
