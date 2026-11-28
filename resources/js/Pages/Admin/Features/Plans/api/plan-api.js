import { plans } from "../../../Database/plans";

export async function getPlans(searchKeyword = "") {
  await new Promise((resolve) => setTimeout(resolve, 300)); // Remove when call real api request.

  /**
   * Implement api request here.
   */

  return plans.filter((plan) =>
    plan.name.toLowerCase().includes(searchKeyword.toLowerCase())
  );
}

export async function getPlan(id) {
  await new Promise((resolve) => setTimeout(resolve, 300)); // Remove when call real api request.

  /**
   * Implement api request here.
   */

  return plans.find((plan) => plan.id === id);
}

export async function updatePlan(id, data) {
  await new Promise((resolve) => setTimeout(resolve, 300));

  /**
 * Implement api request here.
 */

  const index = plans.findIndex((plan) => plan.id === id);

  if (index === -1) {
    throw new Error("Plan not found.");
  }

  return Object.assign(plans[index], {
    id: id,
    ...data,
  });
}

export async function deletePlan(id) {
  await new Promise((resolve) => setTimeout(resolve, 300)); // Remove when call real api request.

  /**
   * Implement api request here.
   */

  const index = plans.findIndex((plan) => plan.id === id);

  if (index === -1) {
    throw new Error("Plan not found!")
  }

  plans.splice(index, 1);
  return true;
}

export async function storePlan(data) {
  await new Promise((resolve) => setTimeout(resolve, 300)); // Remove when call real api request.

  /**
   * Implement api request here.
   */

  return plans.push({
    ...data,
    id: (plans.at(-1)?.id ?? 0) + 1,
  });
}