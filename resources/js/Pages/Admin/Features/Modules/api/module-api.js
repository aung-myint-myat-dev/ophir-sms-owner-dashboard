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

export async function getModule(id) {
  await new Promise((resolve) => setTimeout(resolve, 400));

  /**
   * Implement api request here.
   */

  return modules.find((module) => module.id === id)
}

export async function storeModule(data) {
  await new Promise((resolve) => setTimeout(resolve, 400));

  /**
   * Implement api request here.
   */

  const newModule = {
    id: Math.max(0, ...modules.map((module) => module.id)) + 1,
    ...data,
  };

  modules.push(newModule);

  return newModule;
}

export async function updateModule(id, data) {
  await new Promise((resolve) => setTimeout(resolve, 400));

  /**
   * Implement api request here.
   */

  const index = modules.findIndex((module) => module.id === id);

  if (index === -1) {
    throw new Error("Module not found.");
  }

  modules[index] = {
    ...modules[index],
    ...data,
  };

  return modules[index];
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