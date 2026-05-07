export const simulateGateway = async () => {
  await new Promise((resolve) => setTimeout(resolve, 2000));

  const random = Math.random();

  if (random < 0.7) {
    return {
      success: true,
      reference: `REF_${Date.now()}`
    };
  }

  throw new Error('Gateway Failure');
};