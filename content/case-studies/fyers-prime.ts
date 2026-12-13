import type { CaseStudy, Image } from "@/lib/types";

const img = (file: string, width: number, height: number, alt: string, maxWidth?: number): Image => ({
  src: `/img/prime/${file}`,
  width,
  height,
  alt,
  ...(maxWidth ? { maxWidth } : {}),
});

// FYERS Prime. Written to the case-study rules in AGENTS.md ("Writing case studies"):
// evidence, then decision, then consequence; only facts Shreya gave; no em dashes.
// Open facts (not shipped): headline number/timeframe, outcomes, research, constraints,
// who made the upfront decisions, why each post-release change was made, a real weakness
// for the reflection. See PROJECT-NOTES.md → "Case study open facts".
export const fyersPrime: CaseStudy = {
  slug: "fyers-prime",
  title: "Prime: A Membership Program for FYERS",
  description:
    "Case study: how Shreya R designed FYERS Prime, a yearly membership for active traders, from the Prime page and checkout to what members see after joining.",
  cover: {
    ...img(
      "thumb.jpg",
      2400,
      1200,
      "Prime, a membership program for FYERS: the Prime page and the member page on web, on a deep blue background",
    ),
    background: ["#0c0c14", "#1c27c9"],
  },
  next: { slug: "wealth-view", title: "Wealth view and holdings transfer" },
  sections: [
    {
      id: "overview",
      title: "Overview",
      blocks: [
        { type: "h3", text: "What is FYERS?" },
        {
          type: "p",
          text: "An Indian stock broker with 1M+ users, built for people who take trading seriously. You can trade stocks, futures and options, commodities and currencies, or invest in mutual funds and IPOs, all in one place.",
        },
        { type: "h3", text: "What is Prime?" },
        {
          type: "p",
          text: "A yearly membership for active traders. Members get brokerage-free orders up to a yearly quota, a better MTF (margin trading facility) slab, unlimited use of features that basic users get in limited amounts, premium options analytics, priority support and their own theme.",
        },
        {
          type: "facts",
          items: [
            { label: "Role", value: "Owned the design end to end, from ideation to dev handoff and post-release feedback." },
            { label: "Team", value: ["Abhimanyu Rajput, Lead Product Owner", "Mayank Agarwal, Senior Software Engineer"] },
            { label: "Impact", value: "Opened to ~1,000 whitelisted users, grew weekly based on conversions, then opened to everyone." },
          ],
        },
      ],
    },
    {
      // Exactly three scoped stats when she has them. Hidden until then.
      id: "outcomes",
      title: "Outcomes",
      menu: "Outcomes",
      hidden: true,
      blocks: [
        {
          type: "outcomes",
          items: [
            { value: "—", label: "Prime members who were existing customers (retention)" },
            { value: "—", label: "Prime members who were new customers (acquisition)" },
            { value: "—", label: "[OPEN: third metric, with a time window]" },
          ],
        },
      ],
    },
    {
      id: "context",
      title: "Context",
      blocks: [
        {
          type: "p",
          text: "FYERS wanted a membership that would keep its existing customers and bring in new ones. It had to work for two kinds of users:",
        },
        {
          type: "illustrated",
          items: [
            {
              image: img("avatar-basic.jpg", 1440, 960, "A 3D avatar of a trader in a cap and glasses, making a peace sign, in a plain grey ring"),
              title: "Basic users",
              text: "Everyone on the free plan. Some features have limits.",
            },
            {
              image: img("avatar-prime.jpg", 1440, 960, "The same avatar in a yellow ring with a Prime diamond badge and confetti"),
              title: "Prime members",
              text: "Pay yearly and get those features unlimited, plus the member benefits.",
            },
          ],
        },
      ],
    },
    {
      id: "problem",
      title: "Problem",
      blocks: [
        {
          type: "p",
          text: "Many people used FYERS features, including premium tools like APIs, automations and order flow, without placing their orders on FYERS. Active traders often kept accounts with two or three brokers at once.",
        },
        {
          type: "p",
          text: "So Prime rewards active traders with brokerage-free orders and other benefits. If trading here costs nothing extra, there is little reason to trade anywhere else.",
        },
        { type: "h3", text: "Two things I had to design around" },
        {
          type: "illustrated",
          items: [
            {
              art: "pricingFixed",
              title: "Yearly pricing was fixed",
              text: "Stakeholders chose it from risk and analytics data. I kept it, and put price, GST and the mandate up front at checkout.",
            },
            {
              art: "lockRisk",
              title: "Locking saved items was risky",
              text: "Nobody knew how basic users would react. So Prime opened to ~1,000 users first, and I designed what happens at a limit.",
            },
          ],
        },
      ],
    },
    {
      id: "iterations",
      title: "Iterations",
      blocks: [
        { type: "h3", text: "FYERS One became FYERS Prime" },
        {
          type: "p",
          text: "Prime started as FYERS One. Another FYERS product already had that name, so it became FYERS Prime.",
        },
        { type: "h3", text: "The Manage subscription page was dropped" },
        {
          type: "p",
          text: "A Manage subscription page was planned, to show the plan, renewal date and payment method, and to cancel auto-renewal. We dropped it for this version. Members turn off auto-renewal through their bank or UPI app, and invoices sit in Documents.",
        },
        {
          type: "figureCards",
          cards: [
            {
              background: "#e9ecff",
              images: [img("fyers-one.jpg", 1080, 2328, "FYERS One page: the One logo, Premium Trading, a yearly plan at ₹7,599, three benefit cards and an Unlock Prime button", 240)],
            },
            {
              background: "#f2f2ef",
              images: [
                img("manage-subscription.jpg", 1200, 595, "Manage subscription dialog: the UPI payment method marked Primary, a Cancel auto-renewal button, and two invoices to download", 320),
                img("cancel-autorenewal.jpg", 1000, 853, "Cancel auto-renewal dialog: a reason for cancelling, a note that the plan stays active until the end of the period, and Confirm or Keep subscription", 320),
              ],
            },
          ],
          caption: "FYERS One on the left, and the dropped Manage subscription and Cancel auto-renewal dialogs on the right.",
        },
      ],
    },
    {
      id: "design",
      title: "Final design",
      blocks: [
        { type: "h3", text: "Six decisions made before the first screen", id: "upfront", menu: "Upfront decisions" },
        {
          type: "decisions",
          items: [
            { art: "name", text: "It started as FYERS One, and became FYERS Prime." },
            { art: "whitelist", text: "It opened to about 1,000 whitelisted users first, not everyone." },
            { art: "limits", text: "Basic users get limits on some features. Prime users get them unlimited." },
            { art: "theme", text: "Prime users get their own theme, and can switch back to light or dark." },
            { art: "yearly", text: "One plan, billed yearly." },
            { art: "badge", text: "Anyone can tell a basic user from a Prime user at a glance." },
          ],
        },
        { type: "h3", text: "Final output", id: "final-output", menu: "Final output" },
        {
          type: "video",
          src: "/video/prime-checkout.mp4",
          poster: "/img/prime/checkout-poster.jpg",
          width: 1920,
          height: 1080,
          label: "Prototype: tapping Unlock Prime on the Prime page, adding a UPI ID, paying, then landing on the member page as Prime is activated",
          caption: "From the Prime page to an active membership: Unlock Prime, add a UPI ID, pay, and land on the member page.",
        },
        {
          type: "steps",
          items: [
            {
              title: "The Prime page lives in Profile",
              blocks: [
                {
                  type: "list",
                  items: [
                    "**It sits in Profile**, next to your account details.",
                    "**The free order count comes first**, before the feature list and the Basic vs Prime comparison.",
                    '**"Have a voucher?" sits beside Unlock Prime**, because coupon codes are handed out at events.',
                  ],
                },
              ],
            },
            {
              title: "Checkout states the fine print before you pay",
              blocks: [
                {
                  type: "list",
                  items: [
                    "**Price, total with GST and frequency sit together**, so there is nothing to calculate.",
                    "**It says up front that Prime is non-refundable** and how much the auto-renewal mandate is.",
                    "**If a payment fails, you come back to the plan** with your details kept.",
                  ],
                },
              ],
            },
            {
              title: "Hitting a limit doesn't wreck what a basic user saved",
              blocks: [
                {
                  type: "p",
                  text: "The product owners set the limits. I designed what a basic user sees when they hit one.",
                },
                {
                  type: "list",
                  items: [
                    "**Hitting a limit opens a bottom sheet** that explains it and offers Prime, instead of a dead end.",
                    "**Items above the limit lock instead of disappearing.** Deleting an open one unlocks the next, so nothing is lost.",
                    "**Alerts above the limit keep working**, they just can't be edited.",
                  ],
                },
              ],
            },
            {
              title: "Members see what they're getting",
              blocks: [
                {
                  type: "list",
                  items: [
                    "**The welcome banner shows the auto-renewal date**, so renewal never comes as a surprise.",
                    "**A counter shows how many brokerage-free orders they have used.**",
                    "**The Prime badge sits on your profile picture.**",
                  ],
                },
              ],
            },
            {
              title: "Each event card shows what to do next",
              blocks: [
                {
                  type: "list",
                  items: [
                    "**Two tabs keep live and upcoming events apart** from past ones.",
                    "**Each card shows one next step:** Join now, Register, or a note that the link is on its way.",
                  ],
                },
              ],
            },
          ],
        },
        { type: "h3", text: "A nudge had to name its benefit to earn a spot", id: "touchpoints", menu: "Touchpoints" },
        {
          type: "video",
          src: "/video/prime-nudges.mp4",
          poster: "/img/prime/nudges-poster.jpg",
          width: 1920,
          height: 1080,
          label: "Prime nudges shown on full screens: Markets, the menu, the MTF order window, the MTF page and the charges sheet",
          caption: "Prime nudges on Markets, the menu, MTF orders, the MTF page and charges, each naming the benefit for that screen.",
        },
          {
            type: "p",
            text: "Prime shows up across the product wherever one of its benefits applies: home, the menu, MTF, the order window, charges, withdrawals, portfolio and trading screens. Each of those places has two states: a pitch before you join, and a confirmation after.",
          },
          {
            type: "p",
            text: "Every nudge leads to the Prime page, and no other screen takes payment, so there is one place to decide.",
          },
          {
            type: "p",
            text: 'A generic "Upgrade to Prime" banner on the MTF screen is noise. _A better MTF slab, on the screen where you\'re using MTF_ is information. Where I couldn\'t name the benefit in context, I left the placement out.',
          },
          {
            type: "p",
            text: "After someone joins, the same slots stop selling. Each banner switches to the benefit for that screen, and can be dismissed for good. The locked reports open and the limits lift.",
          },
      ],
    },
    {
      id: "post-release",
      title: "Post-release",
      blocks: [
        { type: "h3", text: "Basic users can see how much of each free limit they've used" },
        {
          type: "figure",
          caption: "Feature usage limits on the Prime page, next to the Basic vs Prime comparison.",
          images: [
            img(
              "prime-usage-limits.png",
              1188,
              232,
              "Feature usage limits: 0 of 5 FIA prompts, 1 of 5 automations, 0 of 25 screeners, 0 of 20 watchlists, 1 of 10 baskets and 0 of 100 alerts",
            ),
          ],
        },
        {
          type: "p",
          text: "I added a Feature usage limits section to the Prime page. It shows how much of each free limit a basic user has used: FIA (the AI tool) prompts, automations, screeners, watchlists, baskets and alerts.",
        },
        { type: "h3", text: "More ways to pay" },
        {
          type: "figure",
          caption: "Generate a QR, then scan it with any UPI app before the timer runs out.",
          images: [
            img(
              "prime-qr.png",
              1116,
              684,
              "Two payment windows: Scan QR with a Generate QR button, then the generated QR with a timer showing it expires in 04:30, a Net banking option and a note to pay from your registered bank account",
            ),
          ],
        },
        {
          type: "list",
          items: [
            "**We removed one of the original payment options** and added QR and NEFT.",
            "**Besides typing a UPI ID, you can generate a QR** and scan it with any UPI app. The QR shows when it expires.",
            "**A note asks you to pay from your registered bank account**, to avoid a rejected payment.",
          ],
        },
        { type: "h3", text: "More tracking on the member page" },
        { type: "placeholder", label: "the extra tracking added to the post-Prime page" },
        { type: "p", text: "I added more tracking to the post-Prime page after release." },
        { type: "h3", text: "Where I would take it next" },
        {
          type: "list",
          items: [
            "**A monthly plan alongside yearly.** Prime is a single yearly plan today, and monthly lowers the barrier for traders who won't commit to a year up front.",
            "**A queue system**, so demand can be managed at launch moments instead of everything opening at once.",
            "**Direct payment**, to cut a step out of checkout.",
          ],
        },
      ],
    },
  ],
};
