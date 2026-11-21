import { companies } from "../../../Database/companies";
import { users } from "../../../Database/users";

export async function getUsers(searchKeyword = "") {
  await new Promise((resolve) => setTimeout(resolve, 300)); // Remove when call real api request.

  /**
   * Implement api request here.
   */

  return users
    .filter((user) =>
      user.name.toLowerCase().includes(searchKeyword.toLowerCase())
    )
    .map((user) => {
      const company = companies.find(
        (company) => company.id === user.company_id
      );

      return {
        ...user,
        company_name: company?.name ?? "Company is deleted or unexit.",
      };
    });
}

export async function deleteUser(id) {
  await new Promise((resolve) => setTimeout(resolve, 300)); // Remove when call real api request.

  /**
   * Implement api request here.
   */

  const index = users.findIndex((user) => user.id === id)

  if (index === -1) {
    throw new Error("No user found.")
  }

  users.splice(index, 1)
  return true;
}