# AI Workflow Comparison: Student Profile Settings

### Correctness & Edge Cases
The initial "lazy" prompt generated a completely unvalidated, bare-bones form. It failed to handle basic edge cases, specifically allowing me to submit a Student ID with random letters and an email without an '@' symbol. It also lacked a simulated success state when clicking the save button, simply refreshing the page instead. In contrast, the "smart" branch handled these constraints perfectly, actively blocking form submission unless the Student ID was exactly 8 digits and the email format was valid.

### Accessibility
The lazy AI completely ignored accessibility standards. It generated standard HTML input fields but omitted `aria-labels` and visual focus states, meaning a screen reader would struggle to navigate the form effectively. By explicitly requesting accessibility in the second round, the smart AI included proper ARIA attributes and ensured the form was fully navigable using only the keyboard.

### Review Effort
The review and correction effort for the lazy branch would have been massive. I would have needed to manually write all the Javascript validation logic for the IDs and emails, rebuild the submission state, and audit the HTML for accessibility issues. The smart branch required almost zero review effort; because I provided the exact constraints, edge cases, and testing requirements upfront, it generated production-ready code on the first try.