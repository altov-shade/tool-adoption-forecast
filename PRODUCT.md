# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Static HTML, CSS and JavaScript with no build step and no framework (pinned in the original brief). Deployed with GitHub Pages from `main`.

## Users

Two audiences weighted equally:
- Hiring leaders judging the author's analytics, forecasting and product judgment.
- Prospective consulting clients (AI rollout and change-management leads) deciding whether the author can answer adoption questions for them.

Both arrive from a portfolio dashboard or profile link, usually spend a minute or two, and toggle the scenarios to see whether the forecast reacts sensibly.

## Product Purpose

Answers one business question for a fictional company: will a new AI assistant reach 120 weekly active users (of 200 eligible employees) by the end of week four, and could better repeat use help? Success is a viewer understanding the forecast, its uncertainty and the effect of retention within seconds, and trusting the method.

## Positioning

An enterprise-grade adoption forecast that shows its working: a fixed-seed, person-level simulation (first-time activation, retention, reactivation) produces the projection, an 80% prediction interval and a probability of hitting the goal, and a scenario switch isolates the effect of one lever (weekly retention).

## Operating Context

Presented like enterprise AI adoption and forecasting software, with short methodology and assumptions notes for evaluators. Viewed on desktop and phone.

## Capabilities and Constraints

- Inputs: 200 eligible; week 1 actual 95 tried / 62 active (invented); week 2 actual 140 tried / 80 active; goal 120 weekly active by end of week 4.
- Model: 4,000 runs, seed 20240611; activation 30%/week of never-tried, reactivation 18%/week of inactive, weekly retention 80% baseline vs 90% improved; per-run parameter spread. Logic in `sim.js` must not change.
- Outputs: projected week-4 median, gap to goal, probability of reaching 120, 80% interval for weeks 3–4, a takeaway explaining what changed.
- Scenarios: Baseline and Improved Repeat Use; only retention differs.
- Must keep: chart with actual, projected, interval and target; data table view; hover readout; phone layout.

## Brand Commitments

- Light background (user confirmed). Other original palette constraints (navy text, single accent) are released.

## Evidence on Hand

All data is simulated and fictional. There are no real customers, benchmarks, testimonials or company names; none may be invented as claims. The probability depends on the stated assumptions and must be labelled as such.

## Product Principles

1. Show the working: every headline number traces to a visible assumption.
2. Uncertainty is part of the answer, not a footnote.
3. One lever at a time, so cause and effect stay legible.
4. Label simulated data wherever a viewer could mistake it for real.

## Accessibility & Inclusion

Readable at phone width without horizontal scroll; identity never by colour alone; a table view of the chart data.
