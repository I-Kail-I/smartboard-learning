export type MathTokenKind =
  | "number"
  | "objects"
  | "operator"
  | "equals"
  | "unknown";

export type MathObjectKind =
  | "apple"
  | "star"
  | "turtle"
  | "orange"
  | "flower"
  | "fish"
  | "bird"
  | "cherry"
  | "rainbow"
  | "bug";

export type MathToken = {
  kind: MathTokenKind;
  text: string;
  object?: MathObjectKind;
  count?: number;
};

export type MathActivityLevel = {
  id: number;
  question: string;
  tokens: MathToken[];
  answer: number;
  choices: number[];
  /** Video pembelajaran belum siap, jadi tampilkan status "Segera datang". */
  notAvailable: boolean;
  video?: {
    src: string;
    poster?: string;
  };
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

const objectsToken = (count: number, object: MathObjectKind): MathToken => ({
  kind: "objects",
  text: String(count),
  object,
  count,
});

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
    notAvailable?: boolean;
    video?: {
      src: string;
      poster?: string;
    };
  }>,
): MathActivityLevel[] {
  return questions.map((question, index) => ({
    ...question,
    id: index + 1,
    // Semua soal belum punya video. Set notAvailable: false dan isi video
    // ketika media pembelajarannya sudah siap.
    notAvailable: question.notAvailable ?? true,
  }));
}

export function shuffleChoices(choices: number[]): number[] {
  const shuffled = [...choices];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[randomIndex]] = [
      shuffled[randomIndex],
      shuffled[index],
    ];
  }
  return shuffled;
}

export const additionActivity: MathActivityConfig = {
  id: "addition",
  title: "Penjumlahan",
  levels: makeLevels([
    {
      question: "2 ditambah 1",
      tokens: [
        numberToken(2),
        operatorToken("+"),
        numberToken(1),
        equalsToken,
        unknownToken,
      ],
      answer: 3,
      choices: [2, 3, 4],
    },
    {
      question: "3 ditambah 2",
      tokens: [
        numberToken(3),
        operatorToken("+"),
        numberToken(2),
        equalsToken,
        unknownToken,
      ],
      answer: 5,
      choices: [4, 5, 6],
    },
    {
      question: "4 ditambah 2",
      tokens: [
        numberToken(4),
        operatorToken("+"),
        numberToken(2),
        equalsToken,
        unknownToken,
      ],
      answer: 6,
      choices: [5, 6, 7],
    },
    {
      question: "5 ditambah 3",
      tokens: [
        numberToken(5),
        operatorToken("+"),
        numberToken(3),
        equalsToken,
        unknownToken,
      ],
      answer: 8,
      choices: [7, 8, 9],
    },
    {
      question: "6 ditambah 2",
      tokens: [
        numberToken(6),
        operatorToken("+"),
        numberToken(2),
        equalsToken,
        unknownToken,
      ],
      answer: 8,
      choices: [7, 8, 9],
    },
    {
      question: "4 ditambah 4",
      tokens: [
        numberToken(4),
        operatorToken("+"),
        numberToken(4),
        equalsToken,
        unknownToken,
      ],
      answer: 8,
      choices: [7, 8, 9],
    },
    {
      question: "5 ditambah 4",
      tokens: [
        numberToken(5),
        operatorToken("+"),
        numberToken(4),
        equalsToken,
        unknownToken,
      ],
      answer: 9,
      choices: [8, 9, 10],
    },
    {
      question: "6 ditambah 5",
      tokens: [
        numberToken(6),
        operatorToken("+"),
        numberToken(5),
        equalsToken,
        unknownToken,
      ],
      answer: 11,
      choices: [10, 11, 12],
    },
    {
      question: "7 ditambah 3",
      tokens: [
        numberToken(7),
        operatorToken("+"),
        numberToken(3),
        equalsToken,
        unknownToken,
      ],
      answer: 10,
      choices: [9, 10, 11],
    },
    {
      question: "8 ditambah 2",
      tokens: [
        numberToken(8),
        operatorToken("+"),
        numberToken(2),
        equalsToken,
        unknownToken,
      ],
      answer: 10,
      choices: [9, 10, 11],
    },
  ]),
};

export const numberRecognitionActivity: MathActivityConfig = {
  id: "number-recognition",
  title: "Mengenal Angka",
  levels: makeLevels(
    ([
      { object: "apple", choices: [1, 2, 3] },
      { object: "star", choices: [2, 3, 4] },
      { object: "turtle", choices: [3, 4, 5] },
      { object: "orange", choices: [4, 5, 6] },
      { object: "flower", choices: [5, 6, 7] },
      { object: "fish", choices: [6, 7, 8] },
      { object: "bird", choices: [7, 8, 9] },
      { object: "cherry", choices: [8, 9, 10] },
      { object: "rainbow", choices: [9, 10, 11] },
      { object: "bug", choices: [9, 10, 12] },
    ] as Array<{ object: MathObjectKind; choices: number[] }>).map(
      ({ object, choices }, index) => {
        const answer = index + 1;
        return {
          question: `hitung ${answer} benda`,
          tokens: [objectsToken(answer, object), unknownToken],
          answer,
          choices,
        };
      },
    ),
  ),
};

export const subtractionActivity: MathActivityConfig = {
  id: "subtraction",
  title: "Pengurangan",
  levels: makeLevels([
    {
      question: "5 dikurangi 2",
      tokens: [
        numberToken(5),
        operatorToken("−"),
        numberToken(2),
        equalsToken,
        unknownToken,
      ],
      answer: 3,
      choices: [2, 3, 4],
    },
    {
      question: "7 dikurangi 3",
      tokens: [
        numberToken(7),
        operatorToken("−"),
        numberToken(3),
        equalsToken,
        unknownToken,
      ],
      answer: 4,
      choices: [3, 4, 5],
    },
    {
      question: "6 dikurangi 4",
      tokens: [
        numberToken(6),
        operatorToken("−"),
        numberToken(4),
        equalsToken,
        unknownToken,
      ],
      answer: 2,
      choices: [1, 2, 3],
    },
    {
      question: "8 dikurangi 5",
      tokens: [
        numberToken(8),
        operatorToken("−"),
        numberToken(5),
        equalsToken,
        unknownToken,
      ],
      answer: 3,
      choices: [2, 3, 4],
    },
    {
      question: "9 dikurangi 3",
      tokens: [
        numberToken(9),
        operatorToken("−"),
        numberToken(3),
        equalsToken,
        unknownToken,
      ],
      answer: 6,
      choices: [5, 6, 7],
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
      question: "10 dikurangi 4",
      tokens: [
        numberToken(10),
        operatorToken("−"),
        numberToken(4),
        equalsToken,
        unknownToken,
      ],
      answer: 6,
      choices: [5, 6, 7],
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
      question: "12 dikurangi 7",
      tokens: [
        numberToken(12),
        operatorToken("−"),
        numberToken(7),
        equalsToken,
        unknownToken,
      ],
      answer: 5,
      choices: [4, 5, 6],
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
  ]),
};

export const multiplicationActivity: MathActivityConfig = {
  id: "multiplication",
  title: "Perkalian",
  levels: makeLevels([
    {
      question: "1 kali 2",
      tokens: [
        numberToken(1),
        operatorToken("×"),
        numberToken(2),
        equalsToken,
        unknownToken,
      ],
      answer: 2,
      choices: [1, 2, 3],
    },
    {
      question: "2 kali 2",
      tokens: [
        numberToken(2),
        operatorToken("×"),
        numberToken(2),
        equalsToken,
        unknownToken,
      ],
      answer: 4,
      choices: [3, 4, 5],
    },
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
      question: "3 kali 2",
      tokens: [
        numberToken(3),
        operatorToken("×"),
        numberToken(2),
        equalsToken,
        unknownToken,
      ],
      answer: 6,
      choices: [5, 6, 7],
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
      question: "2 kali 5",
      tokens: [
        numberToken(2),
        operatorToken("×"),
        numberToken(5),
        equalsToken,
        unknownToken,
      ],
      answer: 10,
      choices: [9, 10, 11],
    },
    {
      question: "4 kali 2",
      tokens: [
        numberToken(4),
        operatorToken("×"),
        numberToken(2),
        equalsToken,
        unknownToken,
      ],
      answer: 8,
      choices: [7, 8, 9],
    },
    {
      question: "4 kali 3",
      tokens: [
        numberToken(4),
        operatorToken("×"),
        numberToken(3),
        equalsToken,
        unknownToken,
      ],
      answer: 12,
      choices: [11, 12, 13],
    },
    {
      question: "5 kali 3",
      tokens: [
        numberToken(5),
        operatorToken("×"),
        numberToken(3),
        equalsToken,
        unknownToken,
      ],
      answer: 15,
      choices: [14, 15, 16],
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
  ]),
};
