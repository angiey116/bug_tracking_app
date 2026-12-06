import { describe, it, expect, beforeEach } from "vitest";
import { JSDOM } from "jsdom";
import { readFileSync } from "node:fs";

const html = readFileSync(
    new URL("./index.html", import.meta.url), "utf8"
);

const script = readFileSync(
    new URL("./script.js", import.meta.url), "utf8"
);

let window;
let document;

beforeEach(() => {
    const dom = new JSDOM(html, {
        runScripts: "outside-only",
        url: "http://localhost"
    });

    window = dom.window;
    document = window.document;
    window.alert = () => {};
    window.eval(script);
});

function submitBug(title, description, severity) {
    document.getElementById("title").value = title;
    document.getElementById("description").value = description;
    document.getElementById("severity").value = severity;

    document.getElementById("bugForm").dispatchEvent(
        new window.Event("submit", {
            bubbles: true,
            cancelable: true
        })
    );
}

describe("Bug Tracking Application", () => {

    it("submits a valid bug report", () => {
        submitBug("Login issue", "Login failed", "High");

        expect(document.getElementById("bugList").textContent)
            .toContain("Login issue");
    });

    it("rejects an empty bug report", () => {
        submitBug("", "", "Low");

        expect(document.getElementById("bugList").children.length)
            .toBe(0);
    });

    it("saves bug reports to localStorage", () => {
        submitBug("Page error", "Page failed", "High");

        const bugs = JSON.parse(
            window.localStorage.getItem("bugs")
        );

        expect(bugs.length).toBe(1);
        expect(bugs[0].title).toBe("Page error");
    });

    it("suggests Critical severity for a crash", () => {
        const input = document.getElementById("description");

        input.value = "Application crash";
        input.dispatchEvent(new window.Event("input"));

        expect(document.getElementById("severitySuggestion").textContent)
            .toBe("Suggested Severity: Critical");
    });

    it("applies the suggested severity", () => {
        const input = document.getElementById("description");

        input.value = "Login failed";
        input.dispatchEvent(new window.Event("input"));

        document.getElementById("applySuggestion").click();

        expect(document.getElementById("severity").value)
            .toBe("High");
    });

    it("filters bugs by severity", () => {
        submitBug("Minor issue", "Color issue", "Low");
        submitBug("Login issue", "Login failed", "High");

        const filter = document.getElementById("filterSeverity");

        filter.value = "High";
        filter.dispatchEvent(new window.Event("change"));

        expect(document.getElementById("bugList").children.length)
            .toBe(1);

        expect(document.getElementById("bugList").textContent)
            .toContain("Login issue");
    });

    it("assigns Open status to new bugs", () => {
        submitBug("New issue", "Button error", "Medium");

        const bugs = JSON.parse(
            window.localStorage.getItem("bugs")
        );

        expect(bugs[0].status).toBe("Open");
    });

    it("deletes a bug report", () => {
        submitBug("Login issue", "Login failed", "High");

        window.confirm = () => true;

        const deleteButton = Array.from(
            document.querySelectorAll("#bugList button")
        ).find(button => button.textContent === "Delete Bug");

        deleteButton.click();

        expect(document.getElementById("bugList").children.length)
            .toBe(0);

        const bugs = JSON.parse(
            window.localStorage.getItem("bugs")
        );

        expect(bugs.length).toBe(0);
    });

    it("searches bug reports", () => {
        submitBug("Login issue", "Login failed", "High");
        submitBug("Display issue", "Incorrect color", "Low");

        const search = document.getElementById("searchBug");

        search.value = "login";
        search.dispatchEvent(new window.Event("input"));

        expect(document.getElementById("bugList").children.length)
            .toBe(1);

        expect(document.getElementById("bugList").textContent)
            .toContain("Login issue");
    });

    it("updates the bug statistics dashboard", () => {
        submitBug("Login issue", "Login failed", "High");
        submitBug("Display issue", "Incorrect color", "Low");

        expect(document.getElementById("totalBugs").textContent)
            .toBe("2");
    });
});
    it("intentional failure to verify CI/CD protection", () => {
    expect(true).toBe(false);
});
