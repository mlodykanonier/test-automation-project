export const dateData = {
  // tests that write entries: one date per test, so they never see each other's data
  TC_08: '2031-01-10',
  TC_09_1: '2031-02-20',
  TC_09_2: '2031-02-10',
  TC_09_3: '2031-03-10',
  TC_09_4: '2031-03-20',
  TC_10_1: '2031-04-10',
  TC_10_2: '2031-04-20',
  TC_11_1: '2031-05-10',
  TC_11_2: '2031-05-20',
  TC_14: '2031-06-10', // the neighbouring days (06-09, 06-11) are reserved for previous/next day navigation
  TC_15: '2031-07-10',

  // tests that never write (TC-16, TC-09.1, TC-09.4): safe to share
  emptyDay: '2031-08-10',

  // boundaries and invalid values for TC-14
  minDate: '2000-01-01',
  maxDate: '2100-12-31',
  belowRangeDate: '1999-12-31',
  aboveRangeDate: '2101-01-01',
  invalidFormatDate: 'abc',
};
