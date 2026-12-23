// Page FAQs from "KEBS.AI FAQ.docx" (Nov 2, 2026). Answers are verbatim. Entry: [question, answer, unused, optional sub-list].
const faqs = {
  index: [
    ['What is KEBS.AI?', 'KEBS.AI is software for running a professional services firm. It covers winning deals, staffing them, delivering the projects, tracking time and billing the client. This kind of software is often called PSA, short for professional services automation.'],
    ['Who is KEBS.AI for?', "It's for firms that sell people's time and expertise, such as IT services, consulting and implementation teams. The main users are services leaders, resource managers, project managers, finance teams and the people who log their time."],
    ['What does "AI-native" mean here? Does the AI make decisions for us?', 'AI is built into every module rather than added on. Our AI assistant, Kaïs AI, points out what changed, explains why and suggests what to do, with the numbers behind it. Your people still approve staffing, discounts and spending. Kaïs AI never saves, submits or approves anything on its own.'],
    ['How is this different from using a project tool plus spreadsheets?', 'In most firms, the deal price, the team, the hours and the invoice live in different places, and someone has to match them up by hand. In KEBS.AI, each step works from the same numbers, so you can see margin from the quote through to the invoice.'],
    ['Do we have to replace our CRM or accounting system?', 'No. KEBS.AI connects to tools like Salesforce, HubSpot and Microsoft Dynamics 365 Sales, and each tool keeps the details it is in charge of.'],
    ['Is our data secure?', 'KEBS.AI has a SOC 2 Type 2 report, is ISO 27001 certified and follows GDPR. The Trust Center has the details.'],
    ['Can we try it before we buy?', 'Yes. The Launch and Scale plans come with a 14-day free trial, and no credit card is needed. You can also book a 30-minute demo that walks one project from quote to invoice.'],
    ['How is KEBS.AI priced?', 'Pricing is per user, per month, and every plan includes Kaïs. Launch is $29, to run delivery and get paid on one platform. Scale is $59, for connected quote-to-cash with resource and margin control. Command is $95, for executive control of revenue, margin and forecast. With annual billing, the prices are $24, $49 and $79 per user per month. Enterprise is priced with the sales team. The Pricing page shows what each plan includes.'],
    ['How long does it take to get started, and will you help move our data?', 'Most firms are up and running in 6 to 8 weeks.']
  ],
  platform: [
    ['What is included in KEBS.AI?', 'KEBS.AI has six parts that work together: CRM, resource management, project management, timesheets, project financials and invoicing and Kaïs, the built-in assistant. Integrations connect it to the tools you already use.'],
    ['How do the parts share information?', 'Each step works from what the step before it already knows. A priced role on a quote can be raised as a staffing request, approved hours feed billing and billing feeds month-end. Nobody has to retype the same numbers. The project is created once the deal is marked Closed Won, so delivery starts from a confirmed deal.'],
    ['Does it work with the way we bill clients?', 'Yes. It supports time and materials, time and materials with an hour cap, fixed fee, hybrid projects that combine these and internal projects. Revenue, budgets and invoices follow the billing type of each project.'],
    ['Who can see what?', 'KEBS.AI comes with default roles for each type of user, such as team members, project managers, resource managers, finance leads and executives. People see and change only what their role allows, and every change is recorded in an audit history.']
  ],
  crm: [
    ['What is a professional services CRM?', "It is a CRM for firms that sell people's time and expertise. It prices work by role, rate and milestone and connects the sale to staffing and delivery. KEBS.AI CRM is part of the KEBS.AI Professional Services Automation (PSA) platform."],
    ['How is KEBS.AI CRM different from Salesforce or HubSpot?', 'General CRMs usually need add-ons to price services by role, show delivery margin or create projects. KEBS.AI CRM does these tasks in the platform that also runs resources, timesheets, project financials and billing.'],
    ['Can we keep our current CRM?', 'Yes. KEBS.AI integrates with Salesforce, HubSpot and Microsoft Dynamics 365 Sales. In the demo, confirm which records sync and in which direction.'],
    ['How long does implementation take?', 'A typical implementation takes 6 to 8 weeks. The time depends on your rate cards, your approval levels and the data that you import.'],
    ['How is KEBS.AI priced?', 'Book a demo to get pricing for your team.'],
    ['How do quote approvals work?', 'You configure an approver role for each approval level. The approval stays on the quote version.'],
    ['What happens when you win an opportunity?', 'You convert it into a project that includes its quote lines, revenue schedule and billing milestones. Resource managers confirm the holds to add the allocations. Sales creates a later change order as a child opportunity. The change order adds a new line to the project forecast.']
  ],
  projects: [
    ["What is professional services project management?", "It is project management for firms that sell people's time and expertise. It tracks the plan, the team, the hours and the contract terms together. KEBS.AI Project Management is part of the KEBS.AI Professional Services Automation (PSA) platform."],
    ["How is KEBS.AI different from Asana, Jira or Microsoft Project?", "General task tools track tasks and dates. Contract terms, rates and billing usually sit in other systems. KEBS.AI shows tasks, staffed hours, contract terms and the forecast on one project record, in the platform that also runs resources, timesheets and billing."],
    ["Can we keep our current task tool or CRM?", "Yes. Confirm which records sync, and in which direction, in the demo."],
    ["Who uses Project Management in KEBS.AI?", "Project managers and delivery managers plan and run each project. Resource managers fill demand requests. Each governance control has an owner, such as the project manager, the delivery owner or finance."],
    ["How is KEBS.AI priced?", "Book a demo for pricing for your team."],
  ],
  'resource-management': [
    ['What is resource management in a professional services automation (PSA) platform?', 'Resource management decides which people work on which projects, and when. In KEBS.AI, a PSA platform, it links each demand to a quote line, ranks candidates with visible rules and tracks utilization against bookings.'],
    ['How is KEBS.AI different from spreadsheets or a project management tool?', 'Spreadsheets and general project tools plan hours. KEBS.AI plans hours against the quote line, so margin, conflicts and held capacity show in one record.'],
    ['Can we keep our HR system?', 'Yes. Your HR system stays the record for identity, employment and payroll. KEBS.AI holds allocation, utilization, skills and billing rates. Confirm the sync scope for your HR system in the demo.'],
    ['How does Kaïs rank people?', 'Kaïs applies fixed rules. Hard gates remove people who cannot do the work. A weighted score ranks the rest and shows the reasons. Kaïs recommends and a person decides.'],
  ],
  timesheets: [
    ["What is professional services timesheet software?", "Professional services timesheet software records the hours that people spend on client and internal work. Approved hours feed revenue recognition and billing. KEBS.AI Timesheet is part of KEBS.AI, a Professional Services Automation (PSA) platform. It connects each hour to the quote line, the project and the allocation."],
    ["How is KEBS.AI different from Harvest, Toggl Track or a spreadsheet?", "Those tools record hours. Someone must then match the hours to projects, rates and invoices. In KEBS.AI, people log time only on allocated tasks, so each hour already belongs to a quote line. Approved hours feed revenue recognition and billing without a manual match."],
    ["Who approves timesheets?", "The project manager on the project assignment approves project time. A line manager approves non-project time. Your administrator sets the approval chain, delegation and escalation in business days."],
    ["Can a manager enter time for someone else?", "Yes. A manager can enter a proxy timesheet for a person who cannot. Approvers can also send one reminder to everyone with an open timesheet."],
  ],
  financials: [
    ['What is project billing and invoicing software?', 'It creates invoices from contract terms and approved work. It compares billed revenue, recognized revenue and cost with the quote that sold the work. KEBS.AI includes it in its Professional Services Automation (PSA) platform, on the same record as CRM, resource, timesheet and project data.'],
    ['How is KEBS.AI different from an accounting tool or a spreadsheet?', 'An accounting tool records journal totals, and a spreadsheet holds a copy of the numbers. KEBS.AI creates each invoice from the quote lines and approved hours that also give recognized revenue. Billed and recognized amounts agree line by line.'],
    ['Can we keep our accounting system or ERP?', 'Yes. KEBS.AI creates invoices and builds the journal entries for revenue, cost and invoices. Your ERP or accounting system receives the journals. Customers pay invoices online through the Stripe or Razorpay integration. KEBS.AI does not process payments. Confirm the sync scope for your system in the demo.'],
    ['How do we correct an invoice after we send it?', 'KEBS.AI posts a correction to the open month and suggests a credit or debit note against the original invoice. Finance approves and issues the note.'],
    ['What happens when a project finishes?', 'The project moves to Completed. Finance can still post corrections, discounts and the final invoice. Finance closes the project when nothing is pending. For a later change, Finance reactivates the project for posting only, with a reason.']
  ],
  kais: [
    ['What are AI agents for professional services automation?', 'AI agents for Professional Services Automation (PSA) read project, staffing, time and revenue data and prepare the next action. Kaïs is the analyst in KEBS.AI, with specialist agents for timesheets, staffing, revenue and approvals. Kaïs recommends and prepares, and a person decides.'],
    ['How is Kaïs different from ChatGPT or Microsoft Copilot?', 'General assistants read documents and email. Kaïs reads the KEBS.AI records from opportunity to invoice and uses the same KPI definitions as your workspaces. Each recommendation names an owner and shows its evidence.'],
    ['Does Kaïs act without approval?', 'No. Kaïs drafts entries, requests and calls to action. You confirm every action before Kaïs saves, submits or approves it.'],
    ['Which Kaïs features use rules?', 'Deal confidence, candidate ranking and timesheet checks use weighted rules today. Each result shows its factors, so your team can check it.'],
    ['Can we keep Outlook and our current AI tools?', 'Yes. Kaïs reads Outlook meetings to draft time entries. Confirm the sync scope in your demo.']
  ],
  integrations: [
    ['Which tools does KEBS.AI connect to?', 'The list includes:', null, [['CRM', 'Salesforce, HubSpot and Microsoft Dynamics 365 Sales.'], ['HR', 'BambooHR.'], ['Sign-in', 'Microsoft Entra ID single sign-on and user setup.'], ['Payments', 'Stripe and Razorpay.'], ['Accounting', 'QuickBooks, Zoho Books and Tally.'], ['Calendars', 'Microsoft 365 and Google Calendar.'], ['Work tools', 'Jira and Azure DevOps.'], ['Chat', 'Microsoft Teams.'], ['Automation', 'Zapier.']]],
    ["Will two tools overwrite each other's data?", 'No. Each detail has one tool in charge of it. Your CRM keeps deal details, KEBS.AI keeps delivery details, your HR system keeps employee details and time off, your payment provider keeps payment status and your accounting system, such as QuickBooks or Zoho Books, keeps final accounting entries.'],
    ['Can we use our own AI assistant with KEBS.AI?', 'Yes. Connect a compatible AI assistant and ask about your projects, tasks and customers in plain English. It sees only what the person asking is allowed to see, every change is recorded, and sensitive actions wait for a person to approve them.'],
    ['What if a tool we use is not listed?', 'Zapier connects KEBS.AI to thousands of other apps.'],
    ['What happens if a sync fails?', 'Syncs retry automatically, and a scheduled check catches anything missed, so records stay in step without manual fixes.']
  ],
  'solutions-executive': [
    ['What will I see when I log in?', 'Your key measures against plan and against your last review, including revenue, gross margin, utilization, backlog, pipeline and days to get paid. Kaïs AI points out the biggest changes first.'],
    ['How do I find out why margin moved?', 'Kaïs AI ranks what drove the change, such as a specific project, the mix of rates or subcontractor costs, and links each one to the projects behind it.'],
    ['Can I trust the numbers?', 'Each measure shows how current the data is, whether finance has reconciled it, and the formula used to calculate it.'],
    ['How are big decisions tracked?', 'Decisions sit in one queue with their value, owner, due date and confidence. At a set review date, KEBS.AI compares the outcome with what was expected, whatever was decided.']
  ],
  'solutions-ps-ops': [
    ['How does KEBS.AI keep sales and delivery aligned?', "Roles priced on a quote become staffing requests linked to that quote, so delivery knows who's needed before the deal closes."],
    ['What happens when a deal is won?', 'The project is created once the deal is marked Closed Won, so delivery starts from a confirmed deal. Open roles stay visible to the delivery team after the handoff.'],
    ['Can we see who changed what?', 'Yes. Stage changes, bookings, approvals, month-end closes and corrections all keep an audit history.'],
    ['Can we run different practices or regions the same way?', 'Yes. Different practices and regions can be run the same way, including in different currencies, so you can compare their results side by side.']
  ],
  'solutions-delivery': [
    ['Will I find out before a project goes over budget?', 'Yes. You see the hours left under the agreed limit, and you get a warning when a role goes over it, before the invoice is due.'],
    ['Can I explain why the forecast changed?', 'Yes. A forecast bridge breaks the change into parts, such as approved change orders, new scope, delays and corrections, each linked to its source.'],
    ["What about roles that still aren't filled?", 'Unfilled roles stay visible on the project, so you can raise or chase a staffing request.'],
    ['Does it work for fixed-fee projects?', 'Yes. Fixed-fee projects track effort and cost against the agreed price, so you can see margin as the work happens.']
  ],
  'solutions-resource': [
    ['What should I work on first each day?', 'A decision queue lists uncovered roles and staffing conflicts, ranked by urgency and by the revenue at risk (an estimate).'],
    ['How do I pick the right person?', 'Candidates are checked against must-have rules and then ranked by fit, with the reasons shown. You make the final call.'],
    ['What if nobody internal fits?', "You can record a decision to hire externally, and the role stays visible against the project until it's filled."],
    ['Can I reserve people for likely deals?', 'Yes. Soft bookings hold people for open deals without counting them as staffed.']
  ],
  'solutions-finance': [
    ['How does KEBS.AI make month-end faster?', 'The month closes on a schedule you set, after checks that timesheets are approved and nothing is waiting. Revenue is counted and entries go to your accounting system.'],
    ['What stops us from billing more than the client agreed?', 'Work over the agreed budget or purchase order is held back until the client approves more. You can see how much budget is left before you bill.'],
    ['How are late or wrong timesheets handled after close?', 'Late hours can be raised as corrections in the project. The project manager confirms them and finance posts them to the right month, with a record of what changed.'],
    ['Who approves discounts and pricing exceptions?', 'You set approval levels by discount size and deal value, so finance only reviews the exceptions.'],
    ['Does it handle US sales tax?', 'Yes. KEBS.AI handles sales tax and billing in multiple currencies.']
  ],
  'industry-it-services': [
    ["What is PSA software for IT services firms?", "PSA (professional services automation) software runs the business side of project work. For an IT services firm, this includes opportunities, quotes, staffing, timesheets, revenue and invoices. KEBS.AI connects these steps in one system. Each hour and each invoice traces back to the quote line that sold it."],
    ["Can KEBS.AI manage fixed-bid, T&M and subscription work for one client?", "Yes. KEBS.AI supports 9 commercial models: T&M Capped, T&M Uncapped, Fixed Bid, Fixed Capacity, Subscription, Retainer, Usage Based, Cost Plus and Hybrid. Each quote line has its own model. KEBS.AI recognizes revenue per quote line, and finance sees one view of the client."],
    ["How does KEBS.AI reduce bench time?", "Open opportunities create demand before the deals close, so resource managers plan early. KEBS.AI flags bench when a billable person stays below 50% utilization for 14 working days. The fit engine then matches that person to open demand by skill and availability."],
    ["How does Kaïs use our data?", "Kaïs works only on your company's data in KEBS.AI. It recommends and prepares actions. A person approves each change to business data."],
    ["How long does implementation take?", "Implementation time takes 6 to 8 weeks."],
    ["Can we try KEBS.AI before we buy?", "Yes. Start a 14-day free trial with your work email. The trial includes sample data and up to 5 users. When the trial ends, your workspace becomes read-only, and KEBS.AI keeps your data for 30 days."]
  ],
  'industry-consulting': [
    ["What is PSA software for consulting firms?", "PSA (professional services automation) software runs the business side of client work. For a consulting firm, this includes proposals, staffing, timesheets, revenue recognition and invoices. KEBS.AI connects these steps in one system, so partners see the margin of each engagement from proposal to invoice."],
    ["Does KEBS.AI support fixed-fee and time-and-materials engagements?", "Yes. KEBS.AI supports 9 commercial models, including T&M Capped, T&M Uncapped, Fixed Bid, Retainer and Hybrid. For fixed-bid work, you select the revenue recognition method for each contract. Each fixed-bid quote line has milestones."],
    ["How does KEBS.AI stop scope creep?", "KEBS.AI records each scope change as a new version of the quote. The change applies from that date forward, and closed months stay as they are. The team sees the new scope and budget, and finance bills the change."],
    ["How does Kaïs use our data?", "Kaïs works only on your company's data in KEBS.AI. It recommends and prepares actions. A person approves each change to business data."],
    ["How long does implementation take?", "Implementation time takes 6 to 8 weeks."],
    ["Can we try KEBS.AI before we buy?", "Yes. Start a 14-day free trial with your work email. The trial includes sample data and up to 5 users. When the trial ends, your workspace becomes read-only, and KEBS.AI keeps your data for 30 days."]
  ],
  'industry-digital-services': [
    ["What is PSA software for digital services firms?", "PSA (professional services automation) software runs the business side of client delivery. For a digital services firm, this includes quotes, squads, sprints, timesheets, revenue and invoices. KEBS.AI connects these steps in one system, so each pod, sprint and project shows its own margin."],
    ["Can one client have a pod, a subscription and a fixed-scope project?", "Yes. KEBS.AI supports 9 commercial models, including Fixed Capacity, Subscription, Usage Based, Fixed Bid, T&M and Hybrid. Each quote line has its own model. KEBS.AI recognizes revenue per quote line, and finance sees one view of the client."],
    ["Does KEBS.AI support agile delivery?", "Yes. A project manager selects Agile or Waterfall when they create the plan. Agile plans use sprints and a Kanban board. Waterfall plans use phases, milestones and tasks."],
    ["How does Kaïs use our data?", "Kaïs works only on your company's data in KEBS.AI. It recommends and prepares actions. A person approves each change to business data."],
    ["Can we try KEBS.AI before we buy?", "Yes. Start a 14-day free trial with your work email. The trial includes sample data and up to 5 users. When the trial ends, your workspace becomes read-only, and KEBS.AI keeps your data for 30 days."]
  ],
  'industry-engineering': [
    ["Why do engineering firms need PSA software?", "Engineering projects run in phases and milestones, often at a fixed fee. A general project tool tracks tasks but not the money. KEBS.AI connects the quote, the milestones, the allocated engineers, the approved time and the invoice, so the firm sees margin for each milestone."],
    ["How does KEBS.AI recognize revenue on fixed-fee projects?", "You select the recognition method for each contract when you create it. KEBS.AI supports Effort %, Cost to cost, Milestone completion, Manual %, Time-based and Allocation percentage. Each fixed-bid quote line has milestones. After a month closes, nobody can change it, and a correction becomes a linked record."],
    ["How does KEBS.AI handle staff who work on site?", "Engineers log time against the work that is allocated to them, by timer, manual entry or Kaïs. Managers approve the time each week or month."],
    ["How does Kaïs use our data?", "Kaïs works only on your company's data in KEBS.AI. It recommends and prepares actions. A person approves each change to business data."],
    ["Can we try KEBS.AI before we buy?", "Yes. Start a 14-day free trial with your work email. The trial includes sample data and up to 5 users. When the trial ends, your workspace becomes read-only, and KEBS.AI keeps your data for 30 days."]
  ]
  ,
  // Comparison pages: copy from "KEBS.AI comparison pages" (Dec 15, 2026). [NEED], [Confirm] and [Link] notes stay visible until the team fills them.
  'compare-scoro': [
    ['Can KEBS.AI replace Scoro?', 'For quotes, staffing, time, revenue recognition, month close and accounting sync, yes. The table shows each difference.'],
    ['How does KEBS.AI recognize revenue?', 'It supports fixed bid, time and materials (capped or uncapped), hybrid, retainer and fixed capacity projects, with four recognition methods. For a fixed bid, you choose the method when you create the project.'],
    ['What happens to a closed month?', 'KEBS.AI locks it. A late timesheet or other change goes to the Corrections tab for Finance, and the closed figures do not change.'],
    ['Does Kaïs change data without asking?', 'No. Kaïs asks you to confirm before it acts, and AI changes wait in one approval queue. Each answer shows its sources.'],
    ['Does KEBS.AI connect to my accounting system?', 'Yes. KEBS.AI sends approved invoices and payments to QuickBooks, Zoho Books or Tally, and posts close journals to your ERP.'],
    ['How much does KEBS.AI cost?', 'KEBS.AI has three plans, priced per user per month: Launch at $29, Scale at $59 and Command at $95. With annual billing, they cost $24, $49 and $79 per user per month. Enterprise pricing is agreed with the KEBS.AI sales team.']
  ],
  'compare-bigtime': [
    ['Can KEBS.AI replace BigTime?', 'For capacity, staffing, approvals, time, revenue recognition, month close and accounting sync, yes. The table shows each difference.'],
    ['Is the candidate ranking AI?', 'No. It is rule-based. KEBS.AI scores each person on seven weighted factors and shows the reason for each score.'],
    ['Does KEBS.AI take leave out of capacity?', 'Yes. Capacity changes by week and takes out leave, holidays and internal work.'],
    ['Can I keep QuickBooks?', 'Yes. KEBS.AI syncs with QuickBooks and posts close journals to your ERP.'],
    ['Does KEBS.AI have a timer?', 'Yes. A one-click task timer turns your work into a time entry.'],
    ['How much does KEBS.AI cost?', 'KEBS.AI has three plans, priced per user per month: Launch at $29, Scale at $59 and Command at $95. With annual billing, they cost $24, $49 and $79 per user per month. Enterprise pricing is agreed with the KEBS.AI sales team.']
  ],
  'compare-rocketlane': [
    ['Do I still need a CRM with KEBS.AI?', 'No. KEBS.AI includes accounts, contacts, opportunities and quotes. If you keep HubSpot, KEBS.AI connects to it.'],
    ['Which Rocketlane plan includes financials?', 'Rocketlane lists resource management, financials, revenue recognition and invoicing on Premium. It lists the revenue ledger, multi-currency and soft allocation on Enterprise.'],
    ['Does KEBS.AI support Agile sprints?', 'Yes. KEBS.AI has sprints, epics and backlogs.'],
    ['Can outside AI tools use KEBS.AI data?', 'Yes. KEBS.AI gives outside AI tools access through MCP.'],
    ['How is Kaïs different from Nitro?', 'Nitro agents do delivery work, such as plans from SOWs, data migration and documents. Kaïs answers with citations and waits for your confirmation before it changes data.'],
    ['How much does KEBS.AI cost?', 'KEBS.AI has three plans, priced per user per month: Launch at $29, Scale at $59 and Command at $95. With annual billing, they cost $24, $49 and $79 per user per month. Enterprise pricing is agreed with the KEBS.AI sales team.']
  ],
  'compare-certinia': [
    ['Do I need Salesforce to use KEBS.AI?', 'No. KEBS.AI includes its own CRM.'],
    ['Can KEBS.AI replace Certinia PSA?', 'For CRM, quotes, staffing, time, revenue recognition, month close and ERP posting, yes. The table shows each difference.'],
    ['How do Kaïs and Veda handle changes?', 'Both ask before they change data. Veda approval cards expire after 30 minutes. Kaïs keeps AI changes in one approval queue and shows the sources of each answer.'],
    ['How long does KEBS.AI take to go live?', 'KEBS.AI takes 6 to 8 weeks to go live.'],
    ['Can I see the product before I buy?', 'Yes. Start a free trial. Certinia offers demo requests only.'],
    ['How much does KEBS.AI cost?', 'KEBS.AI has three plans, priced per user per month: Launch at $29, Scale at $59 and Command at $95. With annual billing, they cost $24, $49 and $79 per user per month. Enterprise pricing is agreed with the KEBS.AI sales team.']
  ]
};
export default faqs;
