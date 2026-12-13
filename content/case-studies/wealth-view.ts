import type { CaseStudy } from "@/lib/types";

// DRAFT, not published. Built from the Wealth view PRD (Google Sheet, tab gid 1306111952, created 24 Aug 2026).
// The PRD says what was specified, not what happened after release, who decided what, or what research was done.
// Everything marked [OPEN: …] needs her answer before this can be published.
//
// Kept off the page on purpose (confidential, from the PRD): the credits offer amount and its threshold,
// the residual-value cut-off, offer economics and revenue goals, vendor and API names, internal insight codes,
// back-office and webhook details.
// 13 Dec 2026, her answers: sole designer end to end; it is live and she has numbers; the offer may be shown
// WITH its figures (₹3,000 credits once ₹3 lakh of holdings land); she did research and will describe it.
// Her call: the SoA → demat conversion flow is left out of this case study entirely.
// 13 Dec 2026, her call: publish now from the PRD and update later. Every [OPEN] gap is either hidden or left out:
// headline is a plain descriptive one (no number yet), team list, outcomes, research, iterations, after release
// and "what I'd do differently" wait for her. Placeholder image boxes show on localhost only.
export const wealthView: CaseStudy = {
  slug: "wealth-view",
  title: "Wealth view: one place for all your money, and one way to bring it to FYERS",
  description: "Case study: Wealth view and holdings transfer for FYERS, one place to see everything an investor holds and bring it over.",
  cover: { src: "/img/wealth-view/transfer-holdings.jpg", alt: "The FYERS Portfolio screen on a phone, with a banner offering 3,000 FYERS credits for transferring holdings", width: 1600, height: 800 },
  sections: [
    {
      id: "context",
      title: "First, a little context",
      blocks: [
        { type: "h3", text: "What is Wealth view?" },
        {
          type: "p",
          text: "Most investors keep their money in many places. Shares sit with two or three brokers. Mutual funds sit with fund houses. Fixed deposits sit with banks.",
        },
        {
          type: "p",
          text: "Wealth view pulls all of it into one screen inside FYERS. It also shows what is quietly costing them money, and helps them bring holdings over to FYERS.",
        },
        {
          type: "p",
          text: "To get people started, FYERS offered **₹3,000 in credits** once ₹3 lakh of their holdings landed. Credits work against brokerage and FYERS Prime.",
        },
        // Role, team and impact card (13 Dec 2026). Numbers are hers, given for now; she will confirm. Developer name to come.
        {
          type: "facts",
          items: [
            { label: "Role", value: "Owned the design end to end, from ideation to dev handoff and post-release feedback." },
            { label: "Team", value: ["Harsh, Product Owner"] },
            { label: "Impact", value: "48,000 people unlocked Wealth view. ₹5 crore of holdings moved to FYERS within a month." },
          ],
        },
      ],
    },
    {
      id: "outcomes",
      title: "Outcomes",
      hidden: true,
      blocks: [{ type: "p", text: "[OPEN: three scoped stats with time window, or keep hidden]" }],
    },
    {
      id: "problem",
      title: "Investors could not see their own money in one place",
      blocks: [
        {
          type: "p",
          text: "Without one view, people could not see their real net worth or their real returns. They also missed what was costing them: commissions on Regular mutual fund plans, low deposit rates and tax they could have saved.",
        },
        {
          type: "p",
          text: "Moving shares to FYERS did not help much either. It meant reading an article or waiting for a call.",
        },
      ],
    },
    {
      id: "research",
      title: "[OPEN: who you spoke to, how many, or what data you looked at]",
      hidden: true,
      blocks: [],
    },
    {
      id: "crux",
      title: "Too many nudges, all saying different things",
      blocks: [
        {
          type: "p",
          text: "Wealth view had a lot to say. Move your shares. Leave your Regular plans. Reinvest your money.",
        },
        {
          type: "p",
          text: "If every message got its own banner, people would not know where they stood. So the real job was deciding what to say, to whom, and when.",
        },
      ],
    },
    {
      id: "constraints",
      title: "Two things I could not design around",
      blocks: [
        {
          type: "cards",
          items: [
            {
              title: "We only know what people connect",
              text: "Mutual funds held outside FYERS stay invisible until the investor links their mutual fund records. The design had to work with half the picture.",
            },
            {
              title: "Not every fund can switch",
              text: "A switch from a Regular plan to its Direct plan is only possible for some folios. Everyone else has to redeem and reinvest.",
            },
          ],
        },
      ],
    },
    {
      id: "decisions",
      title: "Decisions that shaped it",
      menu: "Decisions",
      blocks: [
        {
          type: "steps",
          items: [
            {
              id: "one-banner",
              title: "One banner that always says where you stand",
              menu: "One banner",
              blocks: [
                {
                  type: "p",
                  text: "**The risk:** stacked banners would compete, and people would lose track of their progress.",
                },
                {
                  type: "p",
                  text: "**So:** the Overview gets one banner slot with four states. Eligible, in progress, done, or a different suggestion for smaller amounts. While a transfer is running, its banner never disappears.",
                },
                { type: "placeholder", label: "Overview banner, four states" },
              ],
            },
            {
              id: "one-meter",
              title: "One progress bar, counting only what has landed",
              menu: "Progress",
              blocks: [
                {
                  type: "p",
                  text: "**The risk:** counting shares still in transit would make the number feel unreliable.",
                },
                {
                  type: "p",
                  text: "**So:** one bar shows how much has landed. Pending value never counts. Every amount comes from the same data snapshot, so the banner, chip and bar always match.",
                },
                { type: "placeholder", label: "Tracking screen with one progress bar" },
              ],
            },
            {
              id: "routing",
              title: "Send people straight to the journey that fits",
              menu: "Routing",
              blocks: [
                {
                  type: "p",
                  text: "**The risk:** a menu of options would ask people to choose things that do not apply to them.",
                },
                {
                  type: "p",
                  text: "**So:** Unlock Credits looks at what someone holds. A choice only appears when there is a real choice to make, never a menu with one option. Someone already mid-transfer skips it and lands on their tracking.",
                },
              ],
            },
            {
              id: "priority",
              title: "On the Mutual Funds tab, only the most useful nudge",
              menu: "MF priority",
              blocks: [
                {
                  type: "p",
                  text: "**The risk:** the fund tab had more than one story to tell at once.",
                },
                {
                  type: "p",
                  text: "**So:** one slot with a fixed order. Anything in progress comes first. Then Regular plans that cost commission. Then shares held elsewhere. Snoozing one shows the next, never an empty space.",
                },
              ],
            },
            {
              id: "exit",
              title: "Show the cost of leaving before asking for an OTP",
              menu: "Leaving Regular plans",
              blocks: [
                {
                  type: "p",
                  text: "**The risk:** redeeming a fund triggers exit load and capital gains tax. Hiding that until later would break trust.",
                },
                {
                  type: "p",
                  text: "**So:** real exit load and estimated gains show before the OTP, never blank. Where a fund can switch to its Direct plan, we offer that first, so the money never leaves the market. Redeem is styled as a cautious action, never as the main button.",
                },
                { type: "placeholder", label: "Redemption review with exit load and gains" },
              ],
            },
            {
              id: "honest",
              title: "No promises, no pressure",
              menu: "Tone",
              blocks: [
                {
                  type: "p",
                  text: "**The risk:** money nudges can easily feel pushy.",
                },
                {
                  type: "p",
                  text: "**So:** savings are shown only as commission avoided, never as returns. There is no deadline language. Offer reminders are capped at one a day, while status updates always come through. The reinvest nudge only counts money that has actually arrived, and it stops if someone withdraws that cash.",
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: "transfer",
      title: "Bringing holdings over, with help or alone",
      menu: "Transfer holdings",
      blocks: [
        {
          type: "p",
          text: "Moving shares from another broker used to mean reading an article or waiting for a call. This work brought it into the app.",
        },
        {
          type: "p",
          text: "Tapping Unlock Credits opens one sheet. It shows the ₹3,000 credits, what else comes with moving (instant pledge margin and ₹0 AMC, the annual maintenance charge), and two ways in. **Expert Help** books a 30-minute call. **Do It Yourself** opens a step-by-step guide.",
        },
        {
          type: "p",
          text: "Booking a call takes a date and a time slot. Once it is booked, the Portfolio banner says when the call is, and the call can be rescheduled or cancelled from there.",
        },
        {
          type: "p",
          text: "Transferred Holdings, under Options, lists every stock that came in, with one bar for progress towards ₹3 lakh. A summary shows the total moved in and out.",
        },
        {
          type: "p",
          text: "**Buy price.** The buy price that comes across with a moved stock may not be the real one, so P&L and tax reports would be off. Each holding can be corrected once, with a pointer to the old broker's reports or the CAS (consolidated account statement). A confirmation comes first, because the entry cannot be edited again.",
        },
        {
          type: "video",
          src: "/video/transfer-holdings.mp4",
          poster: "/img/wealth-view/transfer-holdings.jpg",
          width: 1600,
          height: 800,
          label: "Prototype: the credits offer, booking an expert call, the transferred holdings report, then updating a buy price",
          caption: "From the credits offer to a booked call, then the transferred holdings report and a buy price update, so investors can move holdings and keep their P&L right.",
        },
      ],
    },
    {
      id: "states",
      title: "Designing for when things go wrong",
      blocks: [
        {
          type: "p",
          text: "Every transfer and redemption shows a live status and a reference ID. If something fails, the reason shows, with a Retry next to it.",
        },
        {
          type: "p",
          text: "Timelines say one number everywhere. Redemption money takes 2 to 3 working days.",
        },
        { type: "placeholder", label: "Failed item with reason and Retry" },
      ],
    },
    {
      id: "iterations",
      title: "[OPEN: a direction that did not work, and what you changed]",
      hidden: true,
      blocks: [],
    },
    {
      id: "after",
      title: "After release",
      hidden: true,
      blocks: [{ type: "p", text: "[OPEN: is it live? what happened?]" }],
    },
    {
      id: "next",
      title: "What I would do differently next time",
      hidden: true,
      blocks: [{ type: "p", text: "[OPEN: one real weakness]" }],
    },
  ],
};
