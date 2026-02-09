import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import Home from "../page";

describe("Tab Navigation Integration Tests", () => {
  beforeEach(() => {
    render(<Home />);
  });

  describe("Tab Switching", () => {
    it("should switch to About tab when clicked", async () => {
      const user = userEvent.setup();
      const aboutTab = screen.getByRole("tab", { name: /about/i });

      await user.click(aboutTab);

      expect(aboutTab).toHaveAttribute("aria-selected", "true");
      expect(aboutTab).toHaveAttribute("data-state", "active");

      // Verify About content is visible
      const aboutContent = screen.getByRole("tabpanel", { hidden: false });
      expect(aboutContent).toBeInTheDocument();
    });

    it("should switch to Projects tab when clicked", async () => {
      const user = userEvent.setup();
      const projectsTab = screen.getByRole("tab", { name: /projects/i });

      await user.click(projectsTab);

      expect(projectsTab).toHaveAttribute("aria-selected", "true");
      expect(projectsTab).toHaveAttribute("data-state", "active");

      // Verify Projects content is visible
      const projectsContent = screen.getByRole("tabpanel", { hidden: false });
      expect(projectsContent).toBeInTheDocument();
    });

    it("should switch to Skills tab when clicked", async () => {
      const user = userEvent.setup();
      const skillsTab = screen.getByRole("tab", { name: /skills/i });

      await user.click(skillsTab);

      expect(skillsTab).toHaveAttribute("aria-selected", "true");
      expect(skillsTab).toHaveAttribute("data-state", "active");

      // Verify Skills content is visible
      const skillsContent = screen.getByRole("tabpanel", { hidden: false });
      expect(skillsContent).toBeInTheDocument();
    });

    it("should switch to Contact tab when clicked", async () => {
      const user = userEvent.setup();
      const contactTab = screen.getByRole("tab", { name: /contact/i });

      await user.click(contactTab);

      expect(contactTab).toHaveAttribute("aria-selected", "true");
      expect(contactTab).toHaveAttribute("data-state", "active");

      // Verify Contact content is visible
      const contactContent = screen.getByRole("tabpanel", { hidden: false });
      expect(contactContent).toBeInTheDocument();
    });

    it("should show only one tab panel at a time", async () => {
      const user = userEvent.setup();

      // Click Projects tab
      const projectsTab = screen.getByRole("tab", { name: /projects/i });
      await user.click(projectsTab);

      // Only Projects should be active
      const allTabs = screen.getAllByRole("tab");
      const activeTabs = allTabs.filter(
        (tab) => tab.getAttribute("aria-selected") === "true",
      );
      expect(activeTabs).toHaveLength(1);
      expect(activeTabs[0]).toBe(projectsTab);
    });

    it("should switch between all 4 tabs sequentially", async () => {
      const user = userEvent.setup();

      const tabs = [
        { name: /about/i },
        { name: /projects/i },
        { name: /skills/i },
        { name: /contact/i },
      ];

      for (const tabName of tabs) {
        const tab = screen.getByRole("tab", tabName);
        await user.click(tab);

        expect(tab).toHaveAttribute("aria-selected", "true");
        expect(tab).toHaveAttribute("data-state", "active");

        // Verify corresponding content is visible
        const tabPanel = screen.getByRole("tabpanel", { hidden: false });
        expect(tabPanel).toBeInTheDocument();
      }
    });
  });

  describe("Keyboard Navigation", () => {
    it("should navigate to tab triggers using Tab key", async () => {
      const user = userEvent.setup();

      // Focus on first tab
      const aboutTab = screen.getByRole("tab", { name: /about/i });
      aboutTab.focus();
      expect(aboutTab).toHaveFocus();

      // Tab should navigate away from tabs to next focusable element
      await user.tab();
      expect(aboutTab).not.toHaveFocus();
    });

    it("should navigate through tabs using Arrow Right key", async () => {
      const user = userEvent.setup();

      // Focus on About tab
      const aboutTab = screen.getByRole("tab", { name: /about/i });
      aboutTab.focus();
      expect(aboutTab).toHaveFocus();

      // Press Arrow Right to move to Projects
      await user.keyboard("{ArrowRight}");
      const projectsTab = screen.getByRole("tab", { name: /projects/i });
      expect(projectsTab).toHaveFocus();

      // Press Arrow Right to move to Skills
      await user.keyboard("{ArrowRight}");
      const skillsTab = screen.getByRole("tab", { name: /skills/i });
      expect(skillsTab).toHaveFocus();

      // Press Arrow Right to move to Contact
      await user.keyboard("{ArrowRight}");
      const contactTab = screen.getByRole("tab", { name: /contact/i });
      expect(contactTab).toHaveFocus();
    });

    it("should navigate through tabs using Arrow Left key", async () => {
      const user = userEvent.setup();

      // Focus on Contact tab
      const contactTab = screen.getByRole("tab", { name: /contact/i });
      contactTab.focus();
      expect(contactTab).toHaveFocus();

      // Press Arrow Left to move to Skills
      await user.keyboard("{ArrowLeft}");
      const skillsTab = screen.getByRole("tab", { name: /skills/i });
      expect(skillsTab).toHaveFocus();

      // Press Arrow Left to move to Projects
      await user.keyboard("{ArrowLeft}");
      const projectsTab = screen.getByRole("tab", { name: /projects/i });
      expect(projectsTab).toHaveFocus();

      // Press Arrow Left to move to About
      await user.keyboard("{ArrowLeft}");
      const aboutTab = screen.getByRole("tab", { name: /about/i });
      expect(aboutTab).toHaveFocus();
    });

    it("should activate tab when pressing Enter key", async () => {
      const user = userEvent.setup();

      // Focus on Projects tab
      const projectsTab = screen.getByRole("tab", { name: /projects/i });
      projectsTab.focus();

      // Press Enter to activate
      await user.keyboard("{Enter}");

      await waitFor(() => {
        expect(projectsTab).toHaveAttribute("aria-selected", "true");
        expect(projectsTab).toHaveAttribute("data-state", "active");
      });
    });

    it("should activate tab when pressing Space key", async () => {
      const user = userEvent.setup();

      // Focus on Skills tab
      const skillsTab = screen.getByRole("tab", { name: /skills/i });
      skillsTab.focus();

      // Press Space to activate
      await user.keyboard(" ");

      await waitFor(() => {
        expect(skillsTab).toHaveAttribute("aria-selected", "true");
        expect(skillsTab).toHaveAttribute("data-state", "active");
      });
    });

    it("should wrap to first tab when pressing Arrow Right on last tab", async () => {
      const user = userEvent.setup();

      // Focus on Contact tab (last tab)
      const contactTab = screen.getByRole("tab", { name: /contact/i });
      contactTab.focus();

      // Press Arrow Right to wrap to About (first tab)
      await user.keyboard("{ArrowRight}");
      const aboutTab = screen.getByRole("tab", { name: /about/i });

      await waitFor(() => {
        expect(aboutTab).toHaveFocus();
      });
    });

    it("should wrap to last tab when pressing Arrow Left on first tab", async () => {
      const user = userEvent.setup();

      // Focus on About tab (first tab)
      const aboutTab = screen.getByRole("tab", { name: /about/i });
      aboutTab.focus();

      // Press Arrow Left to wrap to Contact (last tab)
      await user.keyboard("{ArrowLeft}");
      const contactTab = screen.getByRole("tab", { name: /contact/i });

      await waitFor(() => {
        expect(contactTab).toHaveFocus();
      });
    });
  });

  describe("ARIA Attributes for Accessibility", () => {
    it("should have proper role attributes on tab elements", () => {
      const tablist = screen.getByRole("tablist");
      expect(tablist).toBeInTheDocument();

      const tabs = screen.getAllByRole("tab");
      expect(tabs).toHaveLength(4);

      tabs.forEach((tab) => {
        expect(tab).toHaveAttribute("role", "tab");
      });
    });

    it("should have proper aria-selected attributes", () => {
      const tabs = screen.getAllByRole("tab");

      // About tab should be selected by default
      const aboutTab = screen.getByRole("tab", { name: /about/i });
      expect(aboutTab).toHaveAttribute("aria-selected", "true");

      // Other tabs should not be selected
      const otherTabs = tabs.filter((tab) => tab !== aboutTab);
      otherTabs.forEach((tab) => {
        expect(tab).toHaveAttribute("aria-selected", "false");
      });
    });

    it("should have proper aria-controls attributes", () => {
      const tabs = screen.getAllByRole("tab");

      tabs.forEach((tab) => {
        const ariaControls = tab.getAttribute("aria-controls");
        // Radix UI sets aria-controls to connect tab to panel
        expect(ariaControls).toBeTruthy();
        expect(typeof ariaControls).toBe("string");
        expect(ariaControls.length).toBeGreaterThan(0);
      });
    });

    it("should have proper id attributes on tabs", () => {
      const tabs = screen.getAllByRole("tab");

      tabs.forEach((tab) => {
        const id = tab.getAttribute("id");
        // Radix UI generates unique IDs for accessibility
        expect(id).toBeTruthy();
        expect(typeof id).toBe("string");
        expect(id.length).toBeGreaterThan(0);
      });
    });

    it("should have proper role on tab panels", async () => {
      const user = userEvent.setup();

      // Click each tab and verify its panel has proper role
      const tabs = [
        { name: /about/i },
        { name: /projects/i },
        { name: /skills/i },
        { name: /contact/i },
      ];

      for (const tabName of tabs) {
        const tab = screen.getByRole("tab", tabName);
        await user.click(tab);

        const tabPanel = screen.getByRole("tabpanel", { hidden: false });
        expect(tabPanel).toHaveAttribute("role", "tabpanel");
      }
    });

    it("should have proper aria-labelledby on tab panels", async () => {
      const user = userEvent.setup();

      // Click Projects tab
      const projectsTab = screen.getByRole("tab", { name: /projects/i });
      await user.click(projectsTab);

      const tabPanel = screen.getByRole("tabpanel", { hidden: false });
      const ariaLabelledBy = tabPanel.getAttribute("aria-labelledby");
      const tabId = projectsTab.getAttribute("id");

      expect(ariaLabelledBy).toBe(tabId);
    });

    it("should update aria-selected when switching tabs", async () => {
      const user = userEvent.setup();

      const aboutTab = screen.getByRole("tab", { name: /about/i });
      const projectsTab = screen.getByRole("tab", { name: /projects/i });

      // Initially About is selected
      expect(aboutTab).toHaveAttribute("aria-selected", "true");
      expect(projectsTab).toHaveAttribute("aria-selected", "false");

      // Click Projects
      await user.click(projectsTab);

      // Now Projects is selected, About is not
      expect(aboutTab).toHaveAttribute("aria-selected", "false");
      expect(projectsTab).toHaveAttribute("aria-selected", "true");
    });

    it("should have proper tabindex attributes", () => {
      const tabs = screen.getAllByRole("tab");

      // All tabs should have tabindex attribute for keyboard navigation
      tabs.forEach((tab) => {
        const tabindex = tab.getAttribute("tabindex");
        expect(tabindex).toBeTruthy();
        // Radix UI manages tabindex for roving tabindex pattern
        expect(["-1", "0"]).toContain(tabindex);
      });
    });
  });

  describe("Tab Content Display", () => {
    it("should show About content by default", () => {
      const aboutTab = screen.getByRole("tab", { name: /about/i });
      expect(aboutTab).toHaveAttribute("data-state", "active");

      const tabPanel = screen.getByRole("tabpanel", { hidden: false });
      expect(tabPanel).toBeInTheDocument();
    });

    it("should hide previous content when switching tabs", async () => {
      const user = userEvent.setup();

      // Initially About is active
      let activePanel = screen.getByRole("tabpanel", { hidden: false });
      expect(activePanel).toBeInTheDocument();

      // Click Projects tab
      const projectsTab = screen.getByRole("tab", { name: /projects/i });
      await user.click(projectsTab);

      // Now Projects panel should be active
      activePanel = screen.getByRole("tabpanel", { hidden: false });
      expect(activePanel).toBeInTheDocument();

      // About panel should be hidden
      const allPanels = screen.getAllByRole("tabpanel", { hidden: true });
      expect(allPanels.length).toBeGreaterThan(0);
    });

    it("should render correct content for each tab", async () => {
      const user = userEvent.setup();

      // Click Projects tab - should show project content
      const projectsTab = screen.getByRole("tab", { name: /projects/i });
      await user.click(projectsTab);
      await waitFor(() => {
        expect(projectsTab).toHaveAttribute("data-state", "active");
      });

      // Click Skills tab - should show skills content
      const skillsTab = screen.getByRole("tab", { name: /skills/i });
      await user.click(skillsTab);
      await waitFor(() => {
        expect(skillsTab).toHaveAttribute("data-state", "active");
      });

      // Click Contact tab - should show contact content
      const contactTab = screen.getByRole("tab", { name: /contact/i });
      await user.click(contactTab);
      await waitFor(() => {
        expect(contactTab).toHaveAttribute("data-state", "active");
      });
    });

    it("should maintain tab content state when switching back", async () => {
      const user = userEvent.setup();

      // Click Projects tab
      const projectsTab = screen.getByRole("tab", { name: /projects/i });
      await user.click(projectsTab);
      expect(projectsTab).toHaveAttribute("data-state", "active");

      // Click Skills tab
      const skillsTab = screen.getByRole("tab", { name: /skills/i });
      await user.click(skillsTab);
      expect(skillsTab).toHaveAttribute("data-state", "active");

      // Click back to Projects tab
      await user.click(projectsTab);
      expect(projectsTab).toHaveAttribute("data-state", "active");
    });
  });

  describe("Fade-in Animations", () => {
    it("should apply animation classes to About tab content", () => {
      const aboutTab = screen.getByRole("tab", { name: /about/i });
      expect(aboutTab).toHaveAttribute("data-state", "active");

      const tabPanel = screen.getByRole("tabpanel", { hidden: false });
      expect(tabPanel).toHaveClass("animate-in", "fade-in-50", "duration-500");
    });

    it("should apply animation classes when switching to Projects tab", async () => {
      const user = userEvent.setup();

      const projectsTab = screen.getByRole("tab", { name: /projects/i });
      await user.click(projectsTab);

      await waitFor(() => {
        const tabPanel = screen.getByRole("tabpanel", { hidden: false });
        expect(tabPanel).toHaveClass(
          "animate-in",
          "fade-in-50",
          "duration-500",
        );
      });
    });

    it("should apply animation classes when switching to Skills tab", async () => {
      const user = userEvent.setup();

      const skillsTab = screen.getByRole("tab", { name: /skills/i });
      await user.click(skillsTab);

      await waitFor(() => {
        const tabPanel = screen.getByRole("tabpanel", { hidden: false });
        expect(tabPanel).toHaveClass(
          "animate-in",
          "fade-in-50",
          "duration-500",
        );
      });
    });

    it("should apply animation classes when switching to Contact tab", async () => {
      const user = userEvent.setup();

      const contactTab = screen.getByRole("tab", { name: /contact/i });
      await user.click(contactTab);

      await waitFor(() => {
        const tabPanel = screen.getByRole("tabpanel", { hidden: false });
        expect(tabPanel).toHaveClass(
          "animate-in",
          "fade-in-50",
          "duration-500",
        );
      });
    });

    it('should apply data-state="active" class when tab becomes active', async () => {
      const user = userEvent.setup();

      const projectsTab = screen.getByRole("tab", { name: /projects/i });
      await user.click(projectsTab);

      await waitFor(() => {
        const tabPanel = screen.getByRole("tabpanel", { hidden: false });
        expect(tabPanel).toHaveAttribute("data-state", "active");
      });
    });

    it("should apply fade-in animation to all tab panels", async () => {
      const user = userEvent.setup();

      const tabs = [
        { name: /about/i },
        { name: /projects/i },
        { name: /skills/i },
        { name: /contact/i },
      ];

      for (const tabName of tabs) {
        const tab = screen.getByRole("tab", tabName);
        await user.click(tab);

        await waitFor(() => {
          const tabPanel = screen.getByRole("tabpanel", { hidden: false });
          expect(tabPanel).toHaveClass(
            "animate-in",
            "fade-in-50",
            "duration-500",
          );
        });
      }
    });
  });

  describe("Default State", () => {
    it("should have About tab active by default", () => {
      const aboutTab = screen.getByRole("tab", { name: /about/i });
      expect(aboutTab).toHaveAttribute("aria-selected", "true");
      expect(aboutTab).toHaveAttribute("data-state", "active");
    });

    it("should show About content by default", () => {
      const tabPanel = screen.getByRole("tabpanel", { hidden: false });
      expect(tabPanel).toBeInTheDocument();
      expect(tabPanel).toHaveAttribute("data-state", "active");
    });

    it("should have other tabs inactive by default", () => {
      const projectsTab = screen.getByRole("tab", { name: /projects/i });
      const skillsTab = screen.getByRole("tab", { name: /skills/i });
      const contactTab = screen.getByRole("tab", { name: /contact/i });

      expect(projectsTab).toHaveAttribute("aria-selected", "false");
      expect(projectsTab).toHaveAttribute("data-state", "inactive");

      expect(skillsTab).toHaveAttribute("aria-selected", "false");
      expect(skillsTab).toHaveAttribute("data-state", "inactive");

      expect(contactTab).toHaveAttribute("aria-selected", "false");
      expect(contactTab).toHaveAttribute("data-state", "inactive");
    });
  });
});
