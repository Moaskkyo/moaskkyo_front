import type { Teacher } from "./types";

export const teacherBaseName = (teacher: Teacher) => teacher.baseName ?? teacher.name;

function suffix(index: number): string {
  let value = index + 1;
  let result = "";
  while (value > 0) {
    value--;
    result = String.fromCharCode(65 + value % 26) + result;
    value = Math.floor(value / 26);
  }
  return result;
}

// 목데이터의 동명이인 표시를 한 번에 갱신합니다. 서버 저장은 수행하지 않습니다.
export function saveTeacher(items: Teacher[], draft: Teacher): Teacher[] {
  const baseName = teacherBaseName(draft).trim();
  const current = items.find((item) => item.id === draft.id);
  const peers = items.filter((item) => item.id !== draft.id && teacherBaseName(item) === baseName);
  const unchangedName = current && teacherBaseName(current) === baseName;
  let saved: Teacher = { ...draft, name: unchangedName ? current.name : baseName, baseName };
  let updated = items;

  if (peers.length) {
    updated = items.map((item) => peers.includes(item) && item.name === baseName
      ? { ...item, baseName, name: `${baseName}A` } : item);
    if (!unchangedName) {
      const usedNames = new Set(updated.filter((item) => item.id !== draft.id).map((item) => item.name));
      let index = peers.length;
      while (usedNames.has(`${baseName}${suffix(index)}`)) index++;
      saved = { ...saved, name: `${baseName}${suffix(index)}` };
    }
  }

  return current ? updated.map((item) => item.id === draft.id ? saved : item) : [...updated, saved];
}
