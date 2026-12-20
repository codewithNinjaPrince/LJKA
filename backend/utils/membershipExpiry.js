// Every membership activated before 1 January 2027 keeps its actual start
// date, but expires together on 31 December 2027. From 1 January 2027 onward
// each membership runs for its own full 365-day term.
const LAUNCH_GRACE_PERIOD_END = new Date("2026-12-31T23:59:59.999+05:30");
const LAUNCH_PERIOD_EXPIRY = new Date("2027-12-31T23:59:59.999+05:30");

const getMembershipExpiryAt = (activatedAt = new Date()) => {
  const activationDate = new Date(activatedAt);

  if (activationDate <= LAUNCH_GRACE_PERIOD_END) {
    return new Date(LAUNCH_PERIOD_EXPIRY);
  }

  return new Date(activationDate.getTime() + (365 * 24 * 60 * 60 * 1000));
};

export { getMembershipExpiryAt, LAUNCH_GRACE_PERIOD_END };
