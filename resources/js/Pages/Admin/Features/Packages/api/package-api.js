import { packages } from "../../../Database/packages";

export async function getPackages(searchKeyword = "") {
  await new Promise((resolve) => setTimeout(resolve, 300)); // Remove when call real api request.
  
  /**
   * Implement api request
   */
  
  return packages.filter((pkg) =>
    pkg.name.toLowerCase().includes(searchKeyword.toLowerCase())
  );
}

export async function deletePackage(id) {
  await new Promise((resolve) => setTimeout(resolve, 300)); // Remove when call real api request.
  
  /**
   * Implement api request
   */

  const index = packages.findIndex((pkg) => pkg.id === id);

  if(index === -1) {
    throw new Error("No package found");
  }
  packages.splice(index, 1);
  return true;
}