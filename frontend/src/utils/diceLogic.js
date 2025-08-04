// 骰子词语数据
export const getDiceWords = () => {
  const diceAWords = [
    { word: "铅笔", image: "pencil.png" },
    { word: "菠萝", image: "pineapple.png" },
    { word: "老师", image: "teacher.png" },
    { word: "音乐", image: "music.png" },
    { word: "头发", image: "hair.png" },
    { word: "巴士", image: "bus.png" }
  ];
  
  const diceBWords = [
    { word: "家", image: "home.png" },
    { word: "包", image: "bag.png" },
    { word: "长", image: "long.png" },
    { word: "生", image: "life.png" },
    { word: "头", image: "head.png" },
    { word: "子", image: "child.png" }
  ];
  
  return { diceAWords, diceBWords };
};

// 计算可能的组合
export const getPossibleCombinations = () => {
  const { diceAWords, diceBWords } = getDiceWords();
  const combinations = [];
  
  diceAWords.forEach(a => {
    diceBWords.forEach(b => {
      combinations.push({
        wordA: a.word,
        wordB: b.word,
        imageA: a.image,
        imageB: b.image
      });
    });
  });
  
  return combinations;
};