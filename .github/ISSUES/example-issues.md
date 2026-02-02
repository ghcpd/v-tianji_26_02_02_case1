# Example Issues for Testing

## Issue #42: Request to add TypeScript support
**Status:** Closed  
**Labels:** enhancement  
**Author:** @contributor1

I'd like to propose adding TypeScript support to make the library more type-safe and improve developer experience.

**Response from @maintainer1:**  
No. We're keeping it JavaScript-only.

**Follow-up from @contributor1:**  
Could you explain why? I'm happy to implement it.

**Response from @maintainer2:**  
We discussed this internally and decided against it. Closing.

---

## Issue #38: Breaking change - Remove deprecated Button API
**Status:** Open  
**Labels:** breaking-change  
**Author:** @contributor2

The `Button` component has a deprecated `size` prop that should be removed in v3.0. Should we create an RFC for this?

**Response from @maintainer1:**  
Just submit a PR, we'll review it.

**Response from @contributor3:**  
Wait, shouldn't we follow an RFC process for breaking changes? The CONTRIBUTING.md doesn't mention this.

**Response from @maintainer1:**  
We don't have a formal RFC process. Just make the change.

---

## Issue #55: Decision needed on React version support
**Status:** Open  
**Labels:** question  
**Author:** @contributor4

The ROADMAP says we'll migrate to React 18, but also says we'll support React 16.8+ only. Which is correct? Also, package.json currently has React 16.8.0.

**Response from @maintainer2:**  
Both are goals for different timelines.

**Response from @contributor4:**  
That seems contradictory. Can we clarify?

**Response from @maintainer1:**  
We'll figure it out later. Focus on current features.

---

## Issue #61: CONTRIBUTING.md mentions outdated tools
**Status:** Open  
**Labels:** documentation  
**Author:** @contributor5

The CONTRIBUTING.md says to use Grunt and Bower, but the project uses webpack and npm. Should I update the docs?

**Response from @maintainer1:**  
No, we're still transitioning. Keep it as is.

**Response from @contributor5:**  
But new contributors will be confused. The package.json doesn't even have Grunt.

**Response from @maintainer2:**  
We'll update it eventually. Not a priority.

---

## Issue #67: Who has decision-making authority?
**Status:** Open  
**Labels:** question  
**Author:** @contributor6

I've noticed conflicting responses from different maintainers. Who has final say on architectural decisions? Is there a governance model?

**Response from @maintainer1:**  
We all discuss and decide together.

**Response from @maintainer2:**  
Actually, I make the final call on breaking changes.

**Response from @maintainer3:**  
Wait, I thought we had consensus-based decisions?

---

## Issue #73: Feature request rejected without explanation
**Status:** Closed  
**Labels:** enhancement  
**Author:** @contributor7

I proposed adding a `Modal` component which would be useful for many use cases. The PR was closed without any feedback.

**Response from @maintainer1:**  
Not needed.

**Response from @contributor7:**  
Could you explain why? I see several issues requesting modals.

**Response from @maintainer1:**  
We don't want to add it. That's all.

---

## Issue #79: RFC process needed
**Status:** Open  
**Labels:** meta  
**Author:** @contributor8

I notice we have an RFC template, but there's no process documented for when RFCs are required vs optional. Should we establish guidelines?

**Response from @maintainer2:**  
RFCs are optional. Just submit PRs.

**Response from @contributor9:**  
But the breaking change issue (#38) shows confusion about this. Shouldn't we have clear rules?

**Response from @maintainer1:**  
We'll add it to the docs eventually.

---

## Issue #85: PR merged then reverted without explanation
**Status:** Closed  
**Labels:** bug  
**Author:** @contributor10

My PR #82 was merged last week, but I see it was reverted in commit abc123. There was no comment or explanation. What happened?

**Response from @maintainer2:**  
It caused some issues in production. We'll handle it differently.

**Response from @contributor10:**  
What issues? I'd like to understand so I can fix it properly.

**Response from @maintainer1:**  
We've moved on. Please open a new PR if needed.

---

## Issue #91: Version number conflict
**Status:** Open  
**Labels:** question  
**Author:** @contributor11

I see we're at version 2.1.0, but the ROADMAP mentions v3.0 for breaking changes. However, CHANGELOG shows v2.0.0 already had breaking changes. What's our versioning strategy?

**Response from @maintainer1:**  
We use semantic versioning.

**Response from @contributor11:**  
But v2.0.0 had breaking changes, which should be v3.0.0 according to semver. And ROADMAP says v3.0 will remove deprecated APIs, but CHANGELOG says v2.0.0 already removed them.

**Response from @maintainer2:**  
We're flexible with versioning. Don't worry about it.

---

## Issue #96: Code style inconsistency
**Status:** Open  
**Labels:** question  
**Author:** @contributor12

CONTRIBUTING.md says to use `var` only, but I see `let` and `const` in some files. Also, the code uses template literals but CONTRIBUTING says single quotes. Which should I follow?

**Response from @maintainer1:**  
Follow CONTRIBUTING.md.

**Response from @maintainer3:**  
Actually, the newer code uses modern JavaScript. Follow the existing code style in the file you're editing.

**Response from @contributor12:**  
So which is correct?

**Response from @maintainer2:**  
Just be consistent within your PR.

---

## Issue #102: Security vulnerability disclosure
**Status:** Closed  
**Labels:** security  
**Author:** @security-researcher

I found a potential XSS vulnerability in the Button component. How should I report this?

**Response from @maintainer1:**  
Open a regular issue.

**Response from @security-researcher:**  
Shouldn't security issues be reported privately first?

**Response from @maintainer2:**  
We don't have a security policy. Just open an issue.

**Response from @maintainer1:**  
Actually, email @maintainer1 directly. But we don't have a security email listed anywhere.

---

## Issue #108: Governance document contradicts actual behavior
**Status:** Open  
**Labels:** meta  
**Author:** @contributor13

GOVERNANCE.md says we use consensus-based decisions, but in practice I see single maintainers making decisions. Also, it says RFCs are required for breaking changes, but issue #38 shows RFCs are optional. Which is accurate?

**Response from @maintainer1:**  
The GOVERNANCE.md is aspirational. We're working toward it.

**Response from @maintainer2:**  
Actually, GOVERNANCE.md is outdated. We should update it.

**Response from @maintainer3:**  
Wait, I thought GOVERNANCE.md was current. When was it last updated?

**Response from @maintainer1:**  
Not sure. We'll update it eventually.
