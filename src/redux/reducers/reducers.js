const initialState = {
  favourites: {
    companies: [],
  },
};

const myReducer = (currentState = initialState, action) => {
  switch (action.type) {
    case "ADD_TO_FAVOURITES":
      return {
        ...currentState,
        favourites: {
          ...currentState.favourites,
          companies: [...currentState.favourites.companies, action.payload],
        },
      };

    default:
      return currentState;
  }
};

export default myReducer;
