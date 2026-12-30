"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  GROWTH_APPROACHES,
  GROWTH_BUDGETS,
  GROWTH_GOALS,
  ORGANIC_SERVICES,
  PERFORMANCE_SERVICES,
  STORAGE_KEYS,
  isValidCustomGrowth,
  servicesForApproach,
  type CustomGrowthSelection,
  type GrowthApproach,
} from "@/lib/marketing-plans";
import Magnetic from "./Magnetic";
import { Arrow } from "./ui";

function toggle(list: string[], value: string): string[] {
  return list.includes(value)
    ? list.filter((item) => item !== value)
    : [...list, value];
}

/**
 * Interactive custom-growth builder. It saves the complete selection and
 * sends the visitor to the contact inquiry form. Nothing is submitted to a
 * server from this component.
 */
export default function CustomGrowthBuilder() {
  const router = useRouter();
  const [approach, setApproach] = useState<GrowthApproach | "">("");
  const [services, setServices] = useState<string[]>([]);
  const [goals, setGoals] = useState<string[]>([]);
  const [budget, setBudget] = useState("");

  const showOrganic = approach === "organic" || approach === "both";
  const showPerformance = approach === "performance" || approach === "both";
  const isComplete =
    approach !== "" &&
    services.length > 0 &&
    goals.length > 0 &&
    budget !== "";

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEYS.customGrowth);
      if (!raw) return;
      const saved: unknown = JSON.parse(raw);
      if (!isValidCustomGrowth(saved)) return;
      setApproach(saved.approach);
      setServices(saved.services);
      setGoals(saved.goals);
      setBudget(saved.budget);
    } catch {
      // Storage can be blocked or hold old data. Start with empty choices.
    }
  }, []);

  const handleApproach = (value: GrowthApproach) => {
    setApproach(value);
    const allowed = servicesForApproach(value);
    setServices((current) =>
      current.filter((service) => allowed.includes(service)),
    );
  };

  const discussPlan = () => {
    if (!isComplete) return;
    const selection: CustomGrowthSelection = {
      approach,
      services,
      goals,
      budget,
    };
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.customGrowth,
        JSON.stringify(selection),
      );
      // A custom plan must never be combined with an old predefined plan.
      window.localStorage.removeItem(STORAGE_KEYS.selectedPlan);
    } catch {
      // Without storage the contact form shows its fallback message.
    }
    router.push("/contact#inquiry");
  };

  return (
    <div className="cg">
      <div className="cg__form">
        {/* A — Approach */}
        <div className="cg__step">
          <fieldset className="cg-fieldset">
            <legend className="cg__legend">
            <span className="cg__letter" aria-hidden="true">
              A
            </span>
            Choose Your Marketing Approach
          </legend>
          <div className="cg-options cg-options--three">
            {GROWTH_APPROACHES.map((option) => (
              <label className="cg-choice" key={option.value}>
                <input
                  type="radio"
                  name="cg-approach"
                  value={option.value}
                  checked={approach === option.value}
                  onChange={() => handleApproach(option.value)}
                />
                <span>{option.label}</span>
              </label>
            ))}
            </div>
          </fieldset>
        </div>

        {/* B — Services */}
        <div className="cg__step">
          <fieldset className="cg-fieldset">
            <legend className="cg__legend">
            <span className="cg__letter" aria-hidden="true">
              B
            </span>
            Select the Services You Need
          </legend>

          {approach === "" ? (
            <p className="cg__hint">
              Choose a marketing approach above to see the services you can
              add.
            </p>
          ) : null}

          <div className="cg__groups">
            {showOrganic ? (
              <div className="cg-group">
                <h3 className="cg-group__title">Organic services</h3>
                <div className="cg-options">
                  {ORGANIC_SERVICES.map((service) => (
                    <label className="cg-choice" key={service}>
                      <input
                        type="checkbox"
                        name="cg-services"
                        value={service}
                        checked={services.includes(service)}
                        onChange={() =>
                          setServices((current) =>
                            toggle(current, service),
                          )
                        }
                      />
                      <span>{service}</span>
                    </label>
                  ))}
                </div>
              </div>
            ) : null}

            {showPerformance ? (
              <div className="cg-group">
                <h3 className="cg-group__title">Performance services</h3>
                <div className="cg-options">
                  {PERFORMANCE_SERVICES.map((service) => (
                    <label className="cg-choice" key={service}>
                      <input
                        type="checkbox"
                        name="cg-services"
                        value={service}
                        checked={services.includes(service)}
                        onChange={() =>
                          setServices((current) =>
                            toggle(current, service),
                          )
                        }
                      />
                      <span>{service}</span>
                    </label>
                  ))}
                </div>
              </div>
            ) : null}
            </div>
          </fieldset>
        </div>

        {/* C — Goals */}
        <div className="cg__step">
          <fieldset className="cg-fieldset">
            <legend className="cg__legend">
            <span className="cg__letter" aria-hidden="true">
              C
            </span>
            What Is Your Primary Business Goal?
          </legend>
          <p className="cg__hint">Choose one or more goals.</p>
          <div className="cg-options">
            {GROWTH_GOALS.map((goal) => (
              <label className="cg-choice" key={goal}>
                <input
                  type="checkbox"
                  name="cg-goals"
                  value={goal}
                  checked={goals.includes(goal)}
                  onChange={() => setGoals((current) => toggle(current, goal))}
                />
                <span>{goal}</span>
              </label>
            ))}
            </div>
          </fieldset>
        </div>

        {/* D — Budget */}
        <div className="cg__step">
          <fieldset className="cg-fieldset">
            <legend className="cg__legend">
            <span className="cg__letter" aria-hidden="true">
              D
            </span>
            Indicative Monthly Budget
          </legend>
          <div className="cg-options">
            {GROWTH_BUDGETS.map((option) => (
              <label className="cg-choice" key={option}>
                <input
                  type="radio"
                  name="cg-budget"
                  value={option}
                  checked={budget === option}
                  onChange={() => setBudget(option)}
                />
                <span>{option}</span>
              </label>
            ))}
          </div>
            <p className="cg__disclaimer">
              These are indicative budget preferences only. They are not fixed
              package prices or confirmed quotations.
            </p>
          </fieldset>
        </div>
      </div>

      {/* E — Summary */}
      <aside className="cg__summary" aria-labelledby="cg-summary-title">
        <span className="cg__summary-kicker">E &mdash; Custom plan summary</span>
        <h2 className="cg__summary-title" id="cg-summary-title">
          Your Growth Plan
        </h2>

        <dl className="cg__sum-list" aria-live="polite">
          <div className="cg__sum-row">
            <dt>Marketing approach</dt>
            <dd>
              {approach ? (
                GROWTH_APPROACHES.find((item) => item.value === approach)
                  ?.label
              ) : (
                <span className="cg__empty">Not selected yet</span>
              )}
            </dd>
          </div>

          <div className="cg__sum-row">
            <dt>Selected services</dt>
            <dd>
              {services.length > 0 ? (
                <ul className="cg__sum-picks">
                  {services.map((service) => (
                    <li key={service}>{service}</li>
                  ))}
                </ul>
              ) : (
                <span className="cg__empty">None selected yet</span>
              )}
            </dd>
          </div>

          <div className="cg__sum-row">
            <dt>Business goals</dt>
            <dd>
              {goals.length > 0 ? (
                <ul className="cg__sum-picks">
                  {goals.map((goal) => (
                    <li key={goal}>{goal}</li>
                  ))}
                </ul>
              ) : (
                <span className="cg__empty">None selected yet</span>
              )}
            </dd>
          </div>

          <div className="cg__sum-row">
            <dt>Budget preference</dt>
            <dd>
              {budget ? (
                budget
              ) : (
                <span className="cg__empty">Not selected yet</span>
              )}
            </dd>
          </div>
        </dl>

        <div className="cg__summary-actions">
          <Magnetic>
            <button
              type="button"
              className="btn btn--crimson cg__cta"
              onClick={discussPlan}
              disabled={!isComplete}
              aria-describedby="cg-cta-hint"
            >
              Discuss My Growth Plan <Arrow />
            </button>
          </Magnetic>
        </div>
        <p className="cg__summary-note" id="cg-cta-hint">
          {isComplete
            ? "Your selections are saved on this device for the contact form. No inquiry is sent from this page."
            : "Choose an approach, at least one service, a goal and a budget to continue to the contact form."}
        </p>
      </aside>
    </div>
  );
}
