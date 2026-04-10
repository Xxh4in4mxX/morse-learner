export const WABUN_MORSE: Record<string, string> = {
  'ア': '__.__', 'イ': '._', 'ウ': '.._', 'エ': '_.___', 'オ': '._...',
  'カ': '._..', 'キ': '_._..', 'ク': '..._', 'ケ': '_.__', 'コ': '____',
  'サ': '_._._', 'シ': '__._.', 'ス': '___._', 'セ': '.___.', 'ソ': '___.',
  'タ': '_.', 'チ': '.._.', 'ツ': '.__.', 'テ': '._.__', 'ト': '.._..',
  'ナ': '._.', 'ニ': '_._.', 'ヌ': '....', 'ネ': '__._', 'ノ': '..__',
  'ハ': '_...', 'ヒ': '__.._', 'フ': '__..', 'ヘ': '.', 'ホ': '_..',
  'マ': '_.._', 'ミ': '.._._', 'ム': '_', 'メ': '_..._', 'モ': '_.._.',
  'ヤ': '.__', 'ユ': '_..__', 'ヨ': '__',
  'ラ': '...', 'リ': '__.', 'ル': '_.__.', 'レ': '___', 'ロ': '._._',
  'ワ': '_._', 'ヰ': '._.._', 'ヱ': '.__..', 'ヲ': '.___', 'ン': '._._.',
  '1': '.____', '2': '..___', '3': '...__', '4': '...._', '5': '.....',
  '6': '_....', '7': '__...', '8': '___..', '9': '____.', '0': '_____',
  'ー': '.__._', '゛': '..', '゜': '..__.'
};

export const getRandomCharacters = (count: number): string[] => {
  const keys = Object.keys(WABUN_MORSE);
  const result: string[] = [];
  for (let i = 0; i < count; i++) {
    result.push(keys[Math.floor(Math.random() * keys.length)]);
  }
  return result;
};

export const getOptions = (correct: string, count: number = 4): string[] => {
  const keys = Object.keys(WABUN_MORSE).filter(k => k !== correct);
  const options = [correct];
  while (options.length < count) {
    const randomKey = keys[Math.floor(Math.random() * keys.length)];
    if (!options.includes(randomKey)) {
      options.push(randomKey);
    }
  }
  return options.sort(() => Math.random() - 0.5);
};
