export type MathTokenKind =
  | "number"
  | "objects"
  | "operator"
  | "equals"
  | "unknown";

export type MathToken = {
  kind: MathTokenKind;
  text: string;
};

export type MathActivityLevel = {
  id: number;
  question: string;
  tokens: MathToken[];
  answer: number;
  choices: number[];
};

export type MathActivityConfig = {
  id: string;
  title: string;
  levels: MathActivityLevel[];
};

const numberToken = (text: number): MathToken => ({
  kind: "number",
  text: String(text),
});

const objectsToken = (count: number, object = "🍎"): MathToken => ({
  kind: "objects",
  text: Array.from({ length: count }, () => object).join(" "),
});

const additionObjectsToken: MathToken = {
  kind: "objects",
  text: "🍎 + 🍎",
};

const operatorToken = (text: string): MathToken => ({
  kind: "operator",
  text,
});

const equalsToken: MathToken = { kind: "equals", text: "=" };
const unknownToken: MathToken = { kind: "unknown", text: "?" };

function makeLevels(
  questions: Array<{
    question: string;
    tokens: MathToken[];
    answer: number;
    choices: number[];
  }>,
): MathActivityLevel[] {
  return questions.map((question, index) => ({
    id: index + 1,
    ...question,
  }));
}

export const additionActivity: MathActivityConfig = {
  id: "addition",
  title: "Penjumlahan",
  levels: makeLevels([
    {
      question: "5 ditambah 3",
      tokens: [
        numberToken(5),
        additionObjectsToken,
        numberToken(3),
        equalsToken,
        unknownToken,
      ],
      answer: 8,
      choices: [7, 8, 9],
    },
    {
      question: "2 ditambah 4",
      tokens: [
        numberToken(2),
        additionObjectsToken,
        numberToken(4),
        equalsToken,
        unknownToken,
      ],
      answer: 6,
      choices: [5, 6, 7],
    },
    {
      question: "6 ditambah 3",
      tokens: [
        numberToken(6),
        additionObjectsToken,
        numberToken(3),
        equalsToken,
        unknownToken,
      ],
      answer: 9,
      choices: [8, 9, 10],
    },
    {
      question: "7 ditambah 5",
      tokens: [
        numberToken(7),
        additionObjectsToken,
        numberToken(5),
        equalsToken,
        unknownToken,
      ],
      answer: 12,
      choices: [11, 12, 13],
    },
    {
      question: "9 ditambah 4",
      tokens: [
        numberToken(9),
        additionObjectsToken,
        numberToken(4),
        equalsToken,
        unknownToken,
      ],
      answer: 13,
      choices: [12, 13, 14],
    },
    {
      question: "8 ditambah 7",
      tokens: [
        numberToken(8),
        additionObjectsToken,
        numberToken(7),
        equalsToken,
        unknownToken,
      ],
      answer: 15,
      choices: [14, 15, 16],
    },
    {
      question: "12 ditambah 6",
      tokens: [
        numberToken(12),
        additionObjectsToken,
        numberToken(6),
        equalsToken,
        unknownToken,
      ],
      answer: 18,
      choices: [17, 18, 19],
    },
    {
      question: "15 ditambah 8",
      tokens: [
        numberToken(15),
        additionObjectsToken,
        numberToken(8),
        equalsToken,
        unknownToken,
      ],
      answer: 23,
      choices: [22, 23, 24],
    },
    {
      question: "21 ditambah 9",
      tokens: [
        numberToken(21),
        additionObjectsToken,
        numberToken(9),
        equalsToken,
        unknownToken,
      ],
      answer: 30,
      choices: [29, 30, 31],
    },
    {
      question: "25 ditambah 17",
      tokens: [
        numberToken(25),
        additionObjectsToken,
        numberToken(17),
        equalsToken,
        unknownToken,
      ],
      answer: 42,
      choices: [40, 42, 43],
    },
  ]),
};

export const numberRecognitionActivity: MathActivityConfig = {
  id: "number-recognition",
  title: "Mengenal Angka",
  levels: makeLevels(
    [
      { object: "🍎", choices: [1, 2, 3] },
      { object: "⭐", choices: [2, 3, 4] },
      { object: "🐢", choices: [3, 4, 5] },
      { object: "🍊", choices: [4, 5, 6] },
      { object: "🌼", choices: [5, 6, 7] },
      { object: "🐠", choices: [6, 7, 8] },
      { object: "🦋", choices: [7, 8, 9] },
      { object: "🍓", choices: [8, 9, 10] },
      { object: "🌈", choices: [9, 10, 11] },
      { object: "🐞", choices: [9, 10, 12] },
    ].map(({ object, choices }, index) => {
      const answer = index + 1;
      return {
        question: `hitung ${answer} benda`,
        tokens: [objectsToken(answer, object), unknownToken],
        answer,
        choices,
      };
    }),
  ),
};

export const subtractionActivity: MathActivityConfig = {
  id: "subtraction",
  title: "Pengurangan",
  levels: makeLevels([
    {
      question: "8 dikurangi 3",
      tokens: [
        numberToken(8),
        operatorToken("−"),
        numberToken(3),
        equalsToken,
        unknownToken,
      ],
      answer: 5,
      choices: [4, 5, 6],
    },
    {
      question: "9 dikurangi 4",
      tokens: [
        numberToken(9),
        operatorToken("−"),
        numberToken(4),
        equalsToken,
        unknownToken,
      ],
      answer: 5,
      choices: [4, 5, 6],
    },
    {
      question: "10 dikurangi 6",
      tokens: [
        numberToken(10),
        operatorToken("−"),
        numberToken(6),
        equalsToken,
        unknownToken,
      ],
      answer: 4,
      choices: [3, 4, 5],
    },
    {
      question: "12 dikurangi 5",
      tokens: [
        numberToken(12),
        operatorToken("−"),
        numberToken(5),
        equalsToken,
        unknownToken,
      ],
      answer: 7,
      choices: [6, 7, 8],
    },
    {
      question: "15 dikurangi 8",
      tokens: [
        numberToken(15),
        operatorToken("−"),
        numberToken(8),
        equalsToken,
        unknownToken,
      ],
      answer: 7,
      choices: [6, 7, 8],
    },
    {
      question: "18 dikurangi 9",
      tokens: [
        numberToken(18),
        operatorToken("−"),
        numberToken(9),
        equalsToken,
        unknownToken,
      ],
      answer: 9,
      choices: [8, 9, 10],
    },
    {
      question: "24 dikurangi 7",
      tokens: [
        numberToken(24),
        operatorToken("−"),
        numberToken(7),
        equalsToken,
        unknownToken,
      ],
      answer: 17,
      choices: [16, 17, 18],
    },
    {
      question: "32 dikurangi 14",
      tokens: [
        numberToken(32),
        operatorToken("−"),
        numberToken(14),
        equalsToken,
        unknownToken,
      ],
      answer: 18,
      choices: [17, 18, 19],
    },
    {
      question: "45 dikurangi 19",
      tokens: [
        numberToken(45),
        operatorToken("−"),
        numberToken(19),
        equalsToken,
        unknownToken,
      ],
      answer: 26,
      choices: [25, 26, 27],
    },
    {
      question: "60 dikurangi 27",
      tokens: [
        numberToken(60),
        operatorToken("−"),
        numberToken(27),
        equalsToken,
        unknownToken,
      ],
      answer: 33,
      choices: [32, 33, 34],
    },
  ]),
};

export const multiplicationActivity: MathActivityConfig = {
  id: "multiplication",
  title: "Perkalian",
  levels: makeLevels([
    {
      question: "2 kali 3",
      tokens: [
        numberToken(2),
        operatorToken("×"),
        numberToken(3),
        equalsToken,
        unknownToken,
      ],
      answer: 6,
      choices: [5, 6, 7],
    },
    {
      question: "2 kali 4",
      tokens: [
        numberToken(2),
        operatorToken("×"),
        numberToken(4),
        equalsToken,
        unknownToken,
      ],
      answer: 8,
      choices: [7, 8, 9],
    },
    {
      question: "3 kali 3",
      tokens: [
        numberToken(3),
        operatorToken("×"),
        numberToken(3),
        equalsToken,
        unknownToken,
      ],
      answer: 9,
      choices: [8, 9, 10],
    },
    {
      question: "3 kali 4",
      tokens: [
        numberToken(3),
        operatorToken("×"),
        numberToken(4),
        equalsToken,
        unknownToken,
      ],
      answer: 12,
      choices: [11, 12, 13],
    },
    {
      question: "4 kali 4",
      tokens: [
        numberToken(4),
        operatorToken("×"),
        numberToken(4),
        equalsToken,
        unknownToken,
      ],
      answer: 16,
      choices: [15, 16, 17],
    },
    {
      question: "5 kali 4",
      tokens: [
        numberToken(5),
        operatorToken("×"),
        numberToken(4),
        equalsToken,
        unknownToken,
      ],
      answer: 20,
      choices: [18, 20, 22],
    },
    {
      question: "6 kali 3",
      tokens: [
        numberToken(6),
        operatorToken("×"),
        numberToken(3),
        equalsToken,
        unknownToken,
      ],
      answer: 18,
      choices: [17, 18, 19],
    },
    {
      question: "7 kali 4",
      tokens: [
        numberToken(7),
        operatorToken("×"),
        numberToken(4),
        equalsToken,
        unknownToken,
      ],
      answer: 28,
      choices: [26, 28, 30],
    },
    {
      question: "8 kali 6",
      tokens: [
        numberToken(8),
        operatorToken("×"),
        numberToken(6),
        equalsToken,
        unknownToken,
      ],
      answer: 48,
      choices: [46, 48, 50],
    },
    {
      question: "9 kali 7",
      tokens: [
        numberToken(9),
        operatorToken("×"),
        numberToken(7),
        equalsToken,
        unknownToken,
      ],
      answer: 63,
      choices: [61, 63, 65],
    },
  ]),
};
