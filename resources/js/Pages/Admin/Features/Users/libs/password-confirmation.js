const USER_ACTION_PASSWORD = "password";

export async function verifyUserActionPassword(password) {
  return password === USER_ACTION_PASSWORD;
}
