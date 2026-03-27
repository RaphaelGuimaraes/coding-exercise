import type { Category, Option, Price, Pricer } from './types';

type SelectionState = {
  size: Price;
  creamer: Price;
};

const priceForSize = (option: Option): Price => {
  switch (option) {
    case 'small':
      return 1.0;
    case 'medium':
      return 1.5;
    case 'large':
      return 2.0;
    default:
      return 0;
  }
};

const priceForCreamer = (option: Option): Price => {
  switch (option) {
    case 'none':
      return 0;
    case 'dairy':
      return 0.25;
    case 'non-dairy':
      return 0.5;
    default:
      return 0;
  }
};

/**
 * A new pricer is created for each coffee being purchased.
 */
export const createPricer = (): Pricer => {
  let state: SelectionState = { size: 0, creamer: 0 };

  return (category: Category, option: Option): Price => {
    state =
      category === 'size'
        ? { ...state, size: priceForSize(option) }
        : { ...state, creamer: priceForCreamer(option) };
    return state.size + state.creamer;
  };
};
