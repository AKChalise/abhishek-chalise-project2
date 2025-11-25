export const easyBoardMock = [
    [
      { value: 1, readOnly: true },
      { value: 0, readOnly: false },
      { value: 3, readOnly: true },
      { value: 0, readOnly: false },
      { value: 5, readOnly: true },
      { value: 0, readOnly: false },
    ],
    [
      { value: 0, readOnly: false },
      { value: 4, readOnly: true },
      { value: 0, readOnly: false },
      { value: 2, readOnly: true },
      { value: 0, readOnly: false },
      { value: 6, readOnly: true },
    ],
    [
      { value: 2, readOnly: true },
      { value: 0, readOnly: false },
      { value: 6, readOnly: true },
      { value: 0, readOnly: false },
      { value: 1, readOnly: true },
      { value: 0, readOnly: false },
    ],
    [
      { value: 0, readOnly: false },
      { value: 1, readOnly: true },
      { value: 0, readOnly: false },
      { value: 5, readOnly: true },
      { value: 0, readOnly: false },
      { value: 3, readOnly: true },
    ],
    [
      { value: 5, readOnly: true },
      { value: 0, readOnly: false },
      { value: 1, readOnly: true },
      { value: 0, readOnly: false },
      { value: 4, readOnly: true },
      { value: 0, readOnly: false },
    ],
    [
      { value: 0, readOnly: false },
      { value: 6, readOnly: true },
      { value: 0, readOnly: false },
      { value: 3, readOnly: true },
      { value: 0, readOnly: false },
      { value: 2, readOnly: true },
    ],
  ];
  
  export const normalBoardMock = Array.from({ length: 9 }, (_, r) =>
    Array.from({ length: 9 }, (_, c) => ({
      value: (r + c) % 9 === 0 ? (r % 9) + 1 : 0,
      readOnly: (r + c) % 9 === 0,
    }))
  );
  