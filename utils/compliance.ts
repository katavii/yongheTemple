const FORBIDDEN_WORDS = [
  '必灵', '保佑', '转运', '辟邪发财', '许愿必成', '开光',
  '占卜', '运势', '算命', '改运', '宗教修行', '灵验', '祈福灵验'
];

export function filterComplianceText(text: string): string {
  let result = text;
  FORBIDDEN_WORDS.forEach(word => {
    const regex = new RegExp(word, 'g');
    result = result.replace(regex, '***');
  });
  return result;
}

export function isCompliantText(text: string): boolean {
  return !FORBIDDEN_WORDS.some(word => text.includes(word));
}
