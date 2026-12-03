import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateOrderEstimate, evaluateAppHealthQuiz } from './estimator';

test('calculateOrderEstimate returns zeroed estimate when no services selected', () => {
  const res = calculateOrderEstimate({
    selectedServices: [],
    stage: 'scratch',
    urgency: 'standard',
    includeMaintenance: false,
  });

  assert.equal(res.minUsd, 0);
  assert.equal(res.maxUsd, 0);
  assert.equal(res.minDays, 0);
  assert.equal(res.bundleDiscountApplied, false);
});

test('calculateOrderEstimate applies bundle discount for 2+ services and urgency multiplier', () => {
  const single = calculateOrderEstimate({
    selectedServices: ['fullstack-web'],
    stage: 'scratch',
    urgency: 'standard',
    includeMaintenance: false,
  });

  const bundled = calculateOrderEstimate({
    selectedServices: ['fullstack-web', 'database-security'],
    stage: 'scratch',
    urgency: 'standard',
    includeMaintenance: true,
  });

  assert.equal(single.bundleDiscountApplied, false);
  assert.equal(bundled.bundleDiscountApplied, true);
  assert.equal(bundled.monthlyRetainerUsd, 450);
  assert.ok(bundled.minUsd > single.minUsd);
  assert.ok(bundled.includedDeliverables.some((d) => d.includes('Indexed DB schema')));

  const urgent = calculateOrderEstimate({
    selectedServices: ['vibe-rescue'],
    stage: 'vibe-fix',
    urgency: 'emergency',
    includeMaintenance: false,
  });
  const standard = calculateOrderEstimate({
    selectedServices: ['vibe-rescue'],
    stage: 'vibe-fix',
    urgency: 'standard',
    includeMaintenance: false,
  });

  assert.ok(urgent.maxUsd > standard.maxUsd);
  assert.ok(urgent.maxDays <= standard.maxDays);
});

test('evaluateAppHealthQuiz classifies high risk into Critical Rescue Required', () => {
  const critical = evaluateAppHealthQuiz([
    { questionId: 'q1', selectedRiskPoints: 5 },
    { questionId: 'q2', selectedRiskPoints: 4 },
    { questionId: 'q3', selectedRiskPoints: 5 },
    { questionId: 'q4', selectedRiskPoints: 4 },
    { questionId: 'q5', selectedRiskPoints: 3 },
  ]);

  assert.equal(critical.tierLabel, 'Critical Rescue Required');
  assert.ok(critical.healthPercent < 48);
  assert.ok(critical.recommendedServices.includes('vibe-rescue'));

  const healthy = evaluateAppHealthQuiz([
    { questionId: 'q1', selectedRiskPoints: 0 },
    { questionId: 'q2', selectedRiskPoints: 1 },
    { questionId: 'q3', selectedRiskPoints: 0 },
    { questionId: 'q4', selectedRiskPoints: 1 },
    { questionId: 'q5', selectedRiskPoints: 0 },
  ]);

  assert.equal(healthy.tierLabel, 'Production Tuning Recommended');
  assert.ok(healthy.healthPercent >= 78);
});
