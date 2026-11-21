import { modules } from "../../../Database/modules";

export async function getModules(searchKeyword = "") {
  await new Promise((resolve) => setTimeout(resolve, 400));

  /**
   * Implement api request here.
   */

  return modules.filter((module) =>
    module.name.toLowerCase().includes(searchKeyword.toLowerCase())
  );
}

export async function deleteModule(id) {
  await new Promise((resolve) => setTimeout(resolve, 400));

  /**
   * Implement api request here.
   */

  const index = modules.findIndex((module) => module.id === id);
  if (index === -1) {
    throw new Error("Module not found.");
  }

  modules.splice(index, 1);
  return true;
}