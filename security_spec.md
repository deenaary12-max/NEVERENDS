# Security Specification for Amour - Valentine Dating

## Data Invariants
1. A user can only read and write their own profile.
2. A user can only see swipes they have performed or swipes performed on them (if premium).
3. A match is only created if both users have liked each other.
4. Profiles are publicly readable for discovery, but sensitive fields should be protected.

## The Dirty Dozen Payloads (Rejection Targets)
1. Setting `isPremium: true` in user profile without paying.
2. Reading another user's `swipes` subcollection.
3. Deleting another user's profile.
4. Updating another user's bio.
5. Creating a match directly with another user without them liking back.
6. Spoofing `createdAt` to be in the past or future.
7. Injecting 2MB payload into `bio`.
8. Setting `uid` of a record to someone else's ID.
9. Listing all `swipes` across the entire database.
10. Updating `displayName` to a 10,000 character string.
11. Modifying `lastMessage` in a match you aren't part of.
12. Reading `UserProfile` without being signed in (if privacy mode is on, but here we allow public discovery for now, let's restrict to signed-in users only).

## Firestore Security Guidelines
- `isValidUserProfile`: validation helper for profile updates.
- `isValidSwipe`: validation for swipes.
- `isOwner(userId)`: helper to check if user owns the document.
