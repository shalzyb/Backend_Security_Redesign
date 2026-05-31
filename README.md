Theory Answers
Question 1

Storing plain passwords is dangerous because if the database is breached, attackers immediately gain access to user accounts. Passwords should be hashed using algorithms like bcrypt so the original password cannot be easily recovered.

Question 2

Authentication verifies identity.

Example:
Logging into Gmail with email and password.

Authorization determines what a user can do after logging in.

Example:
An admin can delete users, while a regular user cannot.

Question 3

JWT expiration limits how long a stolen token remains usable.

If tokens never expire:

attackers can use stolen tokens forever
compromised accounts remain vulnerable
users cannot effectively log out
Question 4

If a hacker gets a valid JWT:

Use short token expiration times.
Implement refresh tokens and token rotation.
Monitor and revoke suspicious sessions or tokens.
Question 5

Logging systems contain security events, user actions, IP addresses, and attack traces. If attackers alter or delete logs, organizations may lose evidence needed to detect breaches, investigate incidents, and maintain compliance.
