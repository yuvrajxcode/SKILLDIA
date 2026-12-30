"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import type { CSSProperties } from "react";
import {
  STORAGE_KEYS,
  type MarketingPlan,
  type SelectedPlan,
} from "@/lib/marketing-plans";
import Magnetic from "./Magnetic";
import { Arrow } from "./ui";

const d = (ms: number) => ({ "--d": `${ms}ms` } as CSSProperties);

/**
 * Shows confirmed plans. Choosing a plan saves it, clears any old custom
 * growth selection and goes straight to the contact inquiry form.
 */
export default function PlanSelection({
  plans,
}: {
  plans: MarketingPlan[];
}) {
  const router = useRouter();
  const [selectedKey, setSelectedKey] = useState<string | null>(null);

  const keyFor = (plan: MarketingPlan) => `${plan.category}:${plan.id}`;

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEYS.selectedPlan);
      if (!raw) return;
      const saved = JSON.parse(raw) as Partial<SelectedPlan> | null;
      if (!saved) return;
      const match = plans.find(
        (plan) =>
          plan.id === saved.id && plan.category === saved.category,
      );
      if (match) setSelectedKey(keyFor(match));
    } catch {
      // Storage can be blocked or unavailable. The page still works.
    }
    // `plans` is a stable module array from lib/marketing-plans.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [plans]);

  const choosePlan = (plan: MarketingPlan) => {
    setSelectedKey(keyFor(plan));
    const record: SelectedPlan = {
      id: plan.id,
      name: plan.name,
      category: plan.category,
      categoryLabel: plan.categoryLabel,
      price: plan.price,
      period: plan.period,
    };
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.selectedPlan,
        JSON.stringify(record),
      );
      // A predefined plan must never be combined with old custom choices.
      window.localStorage.removeItem(STORAGE_KEYS.customGrowth);
    } catch {
      // Without storage the contact form shows its fallback message.
    }
    router.push("/contact#inquiry");
  };

  const selectedPlan =
    plans.find((plan) => keyFor(plan) === selectedKey) ?? null;

  return (
    <div className="plan-selection">
      <p className="plan-selection__status" role="status" aria-live="polite">
        {selectedPlan ? (
          <>
            <span className="plan-selection__dot" aria-hidden="true" />
            Selected plan: <strong>{selectedPlan.name}</strong>
            <span className="plan-selection__sep" aria-hidden="true">
              {" / "}
            </span>
            {selectedPlan.categoryLabel}
          </>
        ) : (
          "Choose a plan to continue to the inquiry form."
        )}
      </p>

      <div className="mplans">
        {plans.map((plan, index) => {
          const isSelected = keyFor(plan) === selectedKey;
          return (
            <article
              key={keyFor(plan)}
              className="mplan"
              data-selected={isSelected ? "true" : undefined}
              aria-labelledby={`plan-${plan.category}-${plan.id}-name`}
              data-reveal="up"
              style={d((index % 2) * 80)}
            >
              <div className="mplan__head">
                <span className="mplan__num" aria-hidden="true">
                  {plan.id}
                </span>
                <div className="mplan__intro">
                  <div className="mplan__title-row">
                    <h3
                      id={`plan-${plan.category}-${plan.id}-name`}
                      className="mplan__name"
                    >
                      {plan.name}
                    </h3>
                    {isSelected ? (
                      <span className="mplan__badge">Selected</span>
                    ) : null}
                  </div>
                  <p className="mplan__desc">{plan.description}</p>
                </div>
                <div className="mplan__price">
                  <span className="mplan__price-value">{plan.price}</span>
                  <span className="mplan__price-period">{plan.period}</span>
                </div>
              </div>

              <div className="mplan__body">
                <div className="mplan__col">
                  <h4 className="mplan__label">What&rsquo;s Included</h4>
                  <ul className="mplan__list">
                    {plan.included.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="mplan__aside">
                  <div>
                    <h4 className="mplan__label">Goal</h4>
                    <p className="mplan__goal">{plan.goal}</p>
                  </div>
                  <div className="mplan__action">
                    <Magnetic strength={0.14}>
                      <button
                        type="button"
                        className={`btn ${
                          isSelected ? "btn--crimson" : "btn--paper"
                        } mplan__choose`}
                        aria-pressed={isSelected}
                        onClick={() => choosePlan(plan)}
                      >
                        Choose This Plan <Arrow />
                      </button>
                    </Magnetic>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
