import { companies } from "../../../Database/companies";

export async function getCompanies(searchKeyword = "") {
  await new Promise((resolve) => setTimeout(resolve, 300)); // Remove when call real api request.

  /**
   * Implement api request here.
   */

  return companies.filter((company) =>
    company.name.toLowerCase().includes(searchKeyword.toLowerCase())
  );
}

export async function deleteCompany(id) {
  await new Promise((resolve) => setTimeout(resolve, 300)); // Remove when call real api request.

  /**
   * Implement api request here.
   */

  const index = companies.findIndex((company) => company.id === id)

  if (index === -1) {
    throw new Error("No company found!")
  }

  companies.splice(index, 1)
  return true;
}