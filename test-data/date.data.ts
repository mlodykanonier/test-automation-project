export const dateData = {
  // tests that write entries: one date per test, so they never see each other's data
  TC_08: '2031-01-10',
  TC_09_2: '2031-02-10',
  TC_09_3: '2031-03-10',
  TC_10_1: '2031-04-10',
  TC_10_2: '2031-04-20',
  TC_11_1: '2031-05-10',
  TC_11_2: '2031-05-20',
  TC_14_1_BASE: '2031-06-10',
  TC_14_1_TARGET: '2031-06-11',
  TC_14_2_BASE: '2031-06-20',
  TC_14_2_START: '2031-06-21',
  TC_14_3_BASE: '2031-06-28',
  TC_14_3_TARGET: '2031-06-29',
  TC_15_1: '2031-07-10',
  TC_15_2: '2031-07-20',
  TC_15_3: '2031-07-30',

  // tests that do not write entries but assert an empty day: dates no other test writes to
  TC_09_1: '2031-02-20',
  TC_09_4: '2031-03-20',
  // day without entries for TC-16
  emptyDay: '2031-08-10',

  // boundaries and invalid values for TC-14
  minDate: '2000-01-01',
  maxDate: '2100-12-31',
  belowRangeDate: '1999-12-31',
  aboveRangeDate: '2101-01-01',
  invalidFormatDate: 'abc',
  // fixed "current day" for TC-14.5
  fixedToday: '2031-03-15',
} as const;

export const invalidDateCases = [
  {
    id: 'TC-14.5.1',
    name: 'invalid date format',
    date: dateData.invalidFormatDate,
  },
  { id: 'TC-14.5.2', name: 'date out of range', date: dateData.belowRangeDate },
] as const;