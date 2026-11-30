import { useState } from "react";
import styled from "@emotion/styled";
import PageHeading from "../../../shared/PageHeading";
import { mockTeachers, saveTeacher as updateTeacherList, type Teacher } from "../../../entities/teacher";
import { TeacherFormModal } from "../../../features/edit-teacher";
import { TeacherSearch } from "../../../features/search-teacher";
import Card from "../../../shared/Card";
import FloorSelect from "../../../shared/FloorSelect";
import { FormButton } from "../../../shared/FormControls";
import { colors } from "../../../shared/styles/colors";

const PAGE_SIZE = 6;

export default function TeachersPage() {
  const [teachers, setTeachers] = useState(mockTeachers);
  const [query, setQuery] = useState("");
  const [floor, setFloor] = useState("");
  const [page, setPage] = useState(1);
  const [modal, setModal] = useState<{ teacher?: Teacher } | null>(null);
  const searchResults = teachers.filter((teacher) => teacher.name.includes(query.trim()));
  const filtered = searchResults.filter((teacher) => !floor || teacher.floor === floor);
  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, pageCount);
  const start = (currentPage - 1) * PAGE_SIZE;
  const visibleTeachers = filtered.slice(start, start + PAGE_SIZE);

  function saveTeacher(teacher: Teacher) {
    setTeachers((items) => updateTeacherList(items, teacher));
    setModal(null);
  }

  function deleteTeacher(teacher: Teacher) {
    if (!window.confirm(`${teacher.name} 선생님의 정보를 삭제하시겠습니까?`)) return;
    setTeachers((items) => items.filter((item) => item.id !== teacher.id));
    setPage(Math.min(currentPage, Math.max(1, Math.ceil((filtered.length - 1) / PAGE_SIZE))));
  }

  return <Page>
    <PageHeading title="선생님 정보" description="선생님의 정보를 확인하고 관리하세요." />
    <Panel aria-labelledby="teachers-title">
      <PanelHeader>
        <div><h2 id="teachers-title">선생님 목록</h2><p>이름으로 검색하거나 층별로 교무실 위치를 확인할 수 있어요.</p></div>
      </PanelHeader>
      <Toolbar>
        <TeacherSearch value={query} teachers={searchResults} onChange={(value) => { setQuery(value); setPage(1); }}
          onSelect={(teacher) => { setQuery(teacher.name); setPage(1); }} />
        <FloorSelect compact includeAll label="층별 필터" value={floor} onChange={(value) => { setFloor(value); setPage(1); }} />
        <RegisterButton type="button" onClick={() => setModal({})}><span aria-hidden="true">＋</span> 선생님 등록</RegisterButton>
      </Toolbar>
      <TableWrapper><Table>
        <colgroup><col style={{ width: "28%" }} /><col style={{ width: "18%" }} /><col style={{ width: "12%" }} /><col /><col style={{ width: 152 }} /></colgroup>
        <thead><tr><th scope="col">선생님 이름</th><th scope="col">과목</th><th scope="col">층</th><th scope="col">교무실</th><th scope="col">관리</th></tr></thead>
        <tbody>{visibleTeachers.map((teacher) => <tr key={teacher.id}>
          <td>{teacher.name} 선생님</td><td>{teacher.subject || "—"}</td><td>{teacher.floor ? `${teacher.floor}층` : "—"}</td><td>{teacher.office || "—"}</td>
          <td><RowActions>
            <EditButton type="button" aria-label={`${teacher.name} 선생님 정보 수정`} onClick={() => setModal({ teacher })}>수정</EditButton>
            <DeleteButton type="button" aria-label={`${teacher.name} 선생님 정보 삭제`} onClick={() => deleteTeacher(teacher)}>삭제</DeleteButton>
          </RowActions></td>
        </tr>)}
        {!visibleTeachers.length && <tr><EmptyCell colSpan={5}>{query.trim() || floor ? "검색 조건에 맞는 선생님이 없습니다." : "등록된 선생님이 없습니다."}</EmptyCell></tr>}
        </tbody>
      </Table></TableWrapper>
      <Footer>
        <Total role="status">총 {filtered.length}명 · {filtered.length ? start + 1 : 0}–{Math.min(start + PAGE_SIZE, filtered.length)}명 표시</Total>
        <Pagination aria-label="선생님 목록 페이지">
          <PageButton type="button" aria-label="이전 페이지" disabled={currentPage === 1} onClick={() => setPage(currentPage - 1)}>‹</PageButton>
          {Array.from({ length: pageCount }, (_, index) => index + 1).map((number) => <PageButton type="button" key={number} aria-label={`${number}페이지`} aria-current={number === currentPage ? "page" : undefined} onClick={() => setPage(number)}>{number}</PageButton>)}
          <PageButton type="button" aria-label="다음 페이지" disabled={currentPage === pageCount} onClick={() => setPage(currentPage + 1)}>›</PageButton>
        </Pagination>
      </Footer>
    </Panel>
    {modal && <TeacherFormModal key={modal.teacher?.id ?? "new"} teacher={modal.teacher} teachers={teachers} onSelectTeacher={(teacher) => setModal({ teacher })} onClose={() => setModal(null)} onSave={saveTeacher} />}
  </Page>;
}

const Page = styled.div`font-size: 14px; line-height: 1.5;`;
const Panel = styled(Card)`
  margin-top: 24px; padding: 24px; border-radius: 12px;
  @media (max-width: 700px) { padding: 20px 16px 16px; }
`;
const PanelHeader = styled.div`
  h2 { font-size: 20px; line-height: 30px; }
  p { color: ${colors.textMuted}; font-size: 14px; margin-top: 4px; line-height: 22px; }
`;
const Toolbar = styled.div`
  display: grid; grid-template-columns: minmax(0, 1fr) 192px 220px; gap: 16px;
  margin-top: 24px; margin-bottom: 20px;
  @media (max-width: 1100px) { grid-template-columns: minmax(0, 1fr) 140px 170px; }
  @media (max-width: 850px) {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    > div:first-of-type { grid-column: 1 / -1; }
  }
`;
const RegisterButton = styled(FormButton)`height: 48px; padding: 0 18px; span { margin-right: 4px; }`;
const TableWrapper = styled.div`overflow-x: auto;`;
const Table = styled.table`
  width: 100%; min-width: 700px; border-collapse: collapse; table-layout: fixed; text-align: left;
  th { height: 44px; padding: 0 16px; background: #F5F7FB; color: ${colors.textMuted}; font-weight: 500; font-size: 13px; }
  td { height: 68px; padding: 0 16px; border-bottom: 1px solid ${colors.border}; overflow-wrap: anywhere; }
  th:last-of-type { text-align: center; }
  td:first-of-type { font-weight: 600; }
  tbody tr:hover { background: #FAFBFE; }
`;
const EmptyCell = styled.td`&& { height: 200px; text-align: center; color: ${colors.textMuted}; font-weight: 400; }`;
const EditButton = styled.button`
  min-width: 48px; min-height: 36px; padding: 6px 10px; border: 1px solid #D6E0F2; border-radius: 6px;
  background: white; color: ${colors.text}; font: inherit; font-size: 13px; font-weight: 500; cursor: pointer;
  &:hover { border-color: ${colors.primary}; background: ${colors.primarySoft}; color: ${colors.primary}; }
`;
const RowActions = styled.div`display: flex; justify-content: center; align-items: center; gap: 8px; white-space: nowrap;`;
const DeleteButton = styled(EditButton)`
  color: #C9182E;
  &:hover { border-color: #F5C7CD; color: #C9182E; background: #FFF2F3; }
`;
const Footer = styled.div`
  display: flex; align-items: center; justify-content: space-between; gap: 16px;
  margin-top: 16px; min-height: 40px; flex-wrap: wrap;
`;
const Total = styled.p`font-size: 12px; color: ${colors.textMuted};`;
const Pagination = styled.nav`display: flex; gap: 4px; flex-wrap: wrap;`;
const PageButton = styled.button`
  width: 36px; height: 36px; border: 0; border-radius: 6px; background: transparent; font: inherit; cursor: pointer;
  &[aria-current="page"] { background: ${colors.primarySoft}; color: ${colors.primary}; font-weight: 700; }
  &:hover:not(:disabled) { background: ${colors.primarySoft}; }
  &:disabled { color: #98A7C0; cursor: default; }
`;
