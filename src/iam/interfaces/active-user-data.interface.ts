/**
 * Represents the active user data extracted from authentication tokens.
 * This interface defines the essential user information available during authenticated requests.
 *
 * @interface ActiveUserData
 *
 * @property {number} sub - The subject identifier (user ID) from the JWT token.
 * @property {string} email - The email address of the authenticated user.
 */
export interface ActiveUserData {
  sub: number;

  email: string;
}
