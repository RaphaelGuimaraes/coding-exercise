import { createPricer } from './pricer';

describe('createPricer', () => {
  it('provides the latest price given the options selected so far', () => {
    // starting a coffee order
    const pricer = createPricer();
    // set the default options
    pricer('size', 'small');
    const defaultPrice = pricer('creamer', 'none');
    expect(defaultPrice).toBe(1.0);
    // user selects dairy creamer
    const priceAfterFirstSelection = pricer('creamer', 'dairy');
    expect(priceAfterFirstSelection).toBe(1.25);
    // user selects non-dairy creamer
    const priceAfterSecondSelection = pricer('creamer', 'non-dairy');
    expect(priceAfterSecondSelection).toBe(1.5);
    // user selects large
    const priceAfterThirdSelection = pricer('size', 'large');
    expect(priceAfterThirdSelection).toBe(2.5);
  });

  it('keeps separate state for each pricer instance', () => {
    const pricerA = createPricer();
    const pricerB = createPricer();

    pricerA('size', 'large');
    pricerA('creamer', 'dairy');

    pricerB('size', 'small');
    pricerB('creamer', 'none');

    expect(pricerA('size', 'large')).toBe(2.25);
    expect(pricerB('creamer', 'none')).toBe(1.0);
  });

  it('yields the same total whether size or creamer is chosen first', () => {
    const pricerSizeFirst = createPricer();
    pricerSizeFirst('size', 'small');
    expect(pricerSizeFirst('creamer', 'none')).toBe(1.0);

    const pricerCreamerFirst = createPricer();
    pricerCreamerFirst('creamer', 'none');
    expect(pricerCreamerFirst('size', 'small')).toBe(1.0);
  });

  it('changes size without resetting creamer selection', () => {
    const pricer = createPricer();
    pricer('size', 'small');
    pricer('creamer', 'non-dairy');
    expect(pricer('size', 'medium')).toBe(2.0);
  });
});
