import { useState } from "react";
import styled from "@emotion/styled";
import { isAxiosError } from "axios";
import { useTeachers } from "../../../entities/teacher";
import { RegisterTeacherModal } from "../../../features/register-teacher";
import { TeacherSearch } from "../../../features/search-teacher";
import Card from "../../../shared/Card";
import FloorSelect from "../../../shared/FloorSelect";
import { FormButton } from "../../../shared/FormControls";
import PageHeading from "../../../shared/PageHeading";
import { getAdminAccessToken } from "../../../shared/api/instance";
import { colors } from "../../../shared/styles/colors";

export default function TeachersPage() {
  const [query, setQuery] = useState("");
  const [floor, setFloor] = useState("");
  const [registrationOpen, setRegistrationOpen] = useState(false);
  const [registeredName, setRegisteredName] = useState("");
  const accessToken = getAdminAccessToken();
  const list = useTeachers(accessToken);
  const errorStatus = isAxiosError(list.error) ? list.error.response?.status : undefined;
  const needsLogin = !accessToken || errorStatus === 401;
  const canRetry = list.isError && !needsLogin && errorStatus !== 403;
  const showTeachers = Boolean(accessToken) && list.isSuccess;
  const allTeachers = showTeachers ? list.data ?? [] : [];
  const keyword = query.trim();
  const teachers = allTeachers.filter((teacher) =>
    teacher.displayName.startsWith(keyword) && (!floor || String(teacher.floor) === floor));
  const floors = [...new Set(allTeachers.flatMap(({ floor }) => floor === null ? [] : [floor]))]
    .sort((a, b) => a - b)
    .map(String);
  const searchResults = teachers.map((teacher) => ({
    id: String(teacher.teacherId),
    name: teacher.displayName,
    subject: teacher.subjectName ?? undefined,
    floor: teacher.floor === null ? "" : String(teacher.floor),
    office: teacher.officeName ?? "",
  }));
  const emptyMessage = keyword || floor ? "검색 조건에 맞는 선생님이 없습니다." : "등록된 선생님이 없습니다.";

  return (
    <Page>
      <PageHeading title="선생님 정보" description="선생님의 과목과 교무실 위치를 확인하세요." />
      <Panel aria-labelledby="teachers-title">
        <PanelHeader>
          <h2 id="teachers-title">선생님 목록</h2>
          <p>이름으로 검색하거나 층별로 교무실 위치를 확인할 수 있어요.</p>
        </PanelHeader>
        <Toolbar>
          <TeacherSearch value={query} teachers={searchResults} onChange={setQuery}
            onSelect={(teacher) => setQuery(teacher.name)} hideEmpty />
          <FloorSelect compact includeAll floors={floors} label="층별 필터" value={floor} onChange={setFloor} />
          <RegisterButton type="button" aria-haspopup="dialog" disabled={needsLogin || errorStatus === 403} onClick={() => {
            setRegisteredName("");
            setRegistrationOpen(true);
          }}><span aria-hidden="true">＋</span> 선생님 등록</RegisterButton>
        </Toolbar>
        {registeredName && <RegistrationStatus role="status">{registeredName} 선생님을 등록했습니다.</RegistrationStatus>}
        <TableWrapper>
          <Table aria-label="선생님 목록" aria-busy={Boolean(accessToken) && list.isFetching}>
            <colgroup><col style={{ width: "30%" }} /><col style={{ width: "22%" }} /><col style={{ width: "15%" }} /><col /></colgroup>
            <thead><tr><th scope="col">선생님 이름</th><th scope="col">과목</th><th scope="col">층</th><th scope="col">교무실</th></tr></thead>
            <tbody>
              {teachers.map((teacher) => (
                <tr key={teacher.teacherId}>
                  <td>{teacher.displayName} 선생님</td>
                  <td>{teacher.subjectName ?? "—"}</td>
                  <td>{teacher.floor === null ? "—" : `${teacher.floor}층`}</td>
                  <td>{teacher.officeName ?? "—"}</td>
                </tr>
              ))}
              {teachers.length === 0 && (
                <tr><EmptyCell colSpan={4}>
                  {needsLogin ? <p role="status">선생님 정보를 조회하려면 관리자 로그인이 필요합니다.</p>
                    : list.isPending ? <p role="status">선생님 정보를 불러오는 중입니다.</p>
                    : list.isError ? <p role="alert">{errorStatus === 403 ? "선생님 정보를 조회할 권한이 없습니다." : "선생님 정보를 불러오지 못했습니다."}</p>
                    : <p role="status">{emptyMessage}</p>}
                  {canRetry && <RetryButton type="button" variant="outline" disabled={list.isFetching}
                    onClick={() => void list.refetch()}>다시 시도</RetryButton>}
                </EmptyCell></tr>
              )}
            </tbody>
          </Table>
        </TableWrapper>
        {showTeachers && <Total role="status">총 {teachers.length}명</Total>}
      </Panel>
      {registrationOpen && <RegisterTeacherModal teachers={allTeachers} onClose={() => setRegistrationOpen(false)}
        onRegistered={(displayName) => {
          setRegisteredName(displayName);
          setQuery("");
          setFloor("");
          setRegistrationOpen(false);
        }} />}
    </Page>
  );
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
  @media (max-width: 980px) { grid-template-columns: minmax(0, 1fr) 140px 170px; }
  @media (max-width: 850px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
    > :first-child { grid-column: 1 / -1; }
  }
  @media (max-width: 420px) { grid-template-columns: minmax(0, 1fr); }
`;
const RegisterButton = styled(FormButton)`height: 48px;`;
const RegistrationStatus = styled.p`margin-bottom: 12px; color: ${colors.text};`;
const TableWrapper = styled.div`overflow-x: auto;`;
const Table = styled.table`
  width: 100%; min-width: 460px; border-collapse: collapse; table-layout: fixed; text-align: left;
  th { height: 44px; padding: 0 16px; background: #F5F7FB; color: ${colors.textMuted}; font-weight: 500; font-size: 13px; }
  td { height: 68px; padding: 0 16px; border-bottom: 1px solid ${colors.border}; overflow-wrap: anywhere; }
  td:first-of-type { font-weight: 600; }
  tbody tr:hover { background: #FAFBFE; }
`;
const EmptyCell = styled.td`&& { height: 200px; text-align: center; color: ${colors.textMuted}; font-weight: 400; }`;
const RetryButton = styled(FormButton)`height: 36px; margin-top: 12px;`;
const Total = styled.p`margin-top: 16px; font-size: 12px; color: ${colors.textMuted};`;
