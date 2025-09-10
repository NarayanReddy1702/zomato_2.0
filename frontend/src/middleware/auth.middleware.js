export const authUser = () => {
  try {
    const token = JSON.parse(localStorage.getItem("userToken")); // no need for JSON.parse if it's just a string

    if (token) {
      return { isAuthontication: true, token };
    } else {
      return { isAuthontication: false };
    }
  } catch (error) {
    return { isAuthontication: false };
  }
};

export const foodPartnerAddItem = () => {
  const foodPartnerToken = localStorage.getItem("foodPartnerToken");
  if (foodPartnerToken) {
    return { isFoodPartnerLogin: true, foodPartnerToken};
  } else {
    return { isFoodPartnerLogin: false };
  }
};
