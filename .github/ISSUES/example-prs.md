# Example Pull Requests for Testing

## PR #82: Add Modal component
**Status:** Merged then Reverted  
**Author:** @contributor10  
**Base:** develop → master

Added a new Modal component with backdrop and close functionality.

**Review Comments:**

@maintainer1: Looks good, approved.

@maintainer2: Actually, I think we should hold off on this. Can you add more tests?

@contributor10: Added more tests. Ready for review.

@maintainer1: Merged.

[Later reverted in commit abc123 without explanation]

---

## PR #95: Update to use const/let instead of var
**Status:** Closed  
**Author:** @contributor14  
**Base:** master

Updates code to use modern JavaScript (const/let) instead of var, as per CONTRIBUTING.md inconsistency.

**Review Comments:**

@maintainer1: CONTRIBUTING.md says to use var. Please follow the guidelines.

@contributor14: But other files use const/let. Should I update CONTRIBUTING.md instead?

@maintainer2: Let's keep var for now. We'll update CONTRIBUTING.md later.

@maintainer3: Actually, I prefer modern JavaScript. Can we merge this?

@maintainer1: No, follow CONTRIBUTING.md. Closing.

---

## PR #101: Remove deprecated Button size prop
**Status:** Open  
**Author:** @contributor15  
**Base:** master  
**Type:** Breaking Change

Removes the deprecated `size` prop from Button component as mentioned in CHANGELOG v2.0.0.

**Review Comments:**

@maintainer1: This is a breaking change. Did you create an RFC?

@contributor15: No, issue #38 said RFCs aren't required. Should I create one?

@maintainer2: RFCs are optional, but breaking changes need two approvals.

@maintainer1: Actually, I can approve breaking changes alone. Approved.

@contributor15: So should I wait for another approval or is this good to merge?

---

## PR #107: Fix CONTRIBUTING.md outdated information
**Status:** Closed  
**Author:** @contributor16  
**Base:** master

Updates CONTRIBUTING.md to remove references to Grunt and Bower, and update Node.js version requirements.

**Review Comments:**

@maintainer1: We're still transitioning. Keep it as is.

@contributor16: But the transition seems to be done - package.json uses webpack, no Grunt.

@maintainer2: We'll update it in a future PR. Closing this for now.

---

## PR #113: Add TypeScript definitions
**Status:** Closed  
**Author:** @contributor17  
**Base:** master

Adds TypeScript type definitions (.d.ts files) without changing the codebase to TypeScript.

**Review Comments:**

@maintainer1: We're JavaScript-only. No TypeScript.

@contributor17: This doesn't change the codebase, just adds type definitions for TypeScript users.

@maintainer2: Still no. We discussed this in issue #42.

@contributor17: But this is different - it's just type definitions, not converting to TypeScript.

@maintainer1: No TypeScript at all. Closing.
