export function calculateLevel(exp) {
  return Math.floor(Math.sqrt(exp / 100)) + 1;
}

export function expForLevel(level) {
  return (level - 1) ** 2 * 100;
}

export function calculateExpReward(result, betAmount) {
  let baseExp = 0;
  if (betAmount === 0) baseExp = 10;
  else if (betAmount <= 25) baseExp = 20;
  else if (betAmount <= 250) baseExp = 50;
  else if (betAmount <= 5000) baseExp = 100;
  else if (betAmount <= 50000) baseExp = 200;
  else baseExp = 500;

  if (result === 'win') return baseExp * 2;
  if (result === 'draw') return Math.floor(baseExp * 0.5);
  if (result === 'loss') return Math.floor(baseExp * 0.2);
  return 0;
}

export async function updateUserAfterGame(user, result, betAmount) {
  if (result === 'win') user.wins += 1;
  else if (result === 'loss') user.losses += 1;
  else if (result === 'draw') user.draws += 1;

  const expGained = calculateExpReward(result, betAmount);
  user.exp += expGained;

  const newLevel = calculateLevel(user.exp);
  const leveledUp = newLevel > user.level;
  user.level = newLevel;

  await user.save();

  return { expGained, leveledUp, newLevel };
}

export async function distributeGems(winner, loser, betAmount, result) {
  if (betAmount === 0) return;

  if (result === 'win') {
    winner.gems += betAmount * 2;
    await winner.save();
  } else if (result === 'draw') {
    winner.gems += betAmount;
    if (loser) {
      loser.gems += betAmount;
      await loser.save();
    }
    await winner.save();
  }
}
