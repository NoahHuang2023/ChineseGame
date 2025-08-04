// 简繁体转换映射
const simplifiedToTraditionalMap = {
  '铅笔': '鉛筆',
  '菠萝': '菠蘿',
  '老师': '老師',
  '音乐': '音樂',
  '头发': '頭髮',
  '巴士': '巴士',
  '家': '家',
  '包': '包',
  '长': '長',
  '生': '生',
  '头': '頭',
  '子': '子'
};

// 单个词转换
export const convertToTraditional = (simplifiedText) => {
  return simplifiedToTraditionalMap[simplifiedText] || simplifiedText;
};

// 句子转换（如果需要）
export const convertSentenceToTraditional = (sentence) => {
  return sentence.split('').map(char => {
    return simplifiedToTraditionalMap[char] || char;
  }).join('');
};