import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import styled from "@emotion/styled";
import { isAxiosError } from "axios";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteTeacher, teacherListQueryKey, useTeachers, type TeacherListItem } from "../../../entities/teacher";
import { TeacherFormModal } from "../../../features/edit-teacher";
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
  const [statusMessage, setStatusMessage] = useState("");
  useEffect(() => {
    if (!statusMessage) return;
    const timeout = window.setTimeout(() => setStatusMessage(""), 3000);
    return () => window.clearTimeout(timeout);
  }, [statusMessage]);
  const [teacherToEdit, setTeacherToEdit] = useState<TeacherListItem | null>(null);
  const accessToken = getAdminAccessToken();
  const list = useTeachers(accessToken);
  const queryClient = useQueryClient();
  const removal = useMutation({
    mutationFn: (teacher: TeacherListItem) => deleteTeacher(teacher.teacherId),
    retry: false,
    onSuccess: async (_, teacher) => {
      setStatusMessage(`${teacher.displayName} 선생님을 삭제했습니다.`);
      await queryClient.invalidateQueries({ queryKey: teacherListQueryKey });
    },
    onError: (error) => {
      const response = isAxiosError<{ message?: string; code?: string }>(error) ? error.response : undefined;
      setStatusMessage(response?.data?.message || "선생님 정보를 삭제하지 못했습니다.");
      if (response?.data?.code === "TEACHER_NOT_FOUND") {
        void queryClient.invalidateQueries({ queryKey: teacherListQueryKey });
      }
    },
  });

  function confirmDeletion(teacher: TeacherListItem) {
    if (!window.confirm(`${teacher.displayName} 선생님을 삭제할까요? 이 선생님의 자습 감독 기록도 함께 삭제됩니다.`)) return;
    setStatusMessage("");
    removal.mutate(teacher);
  }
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
            setStatusMessage("");
            setRegistrationOpen(true);
          }}><span aria-hidden="true">＋</span> 선생님 등록</RegisterButton>
        </Toolbar>
        {statusMessage && createPortal(<TeacherStatus role="status">{statusMessage}</TeacherStatus>, document.body)}
        <TableWrapper>
          <Table aria-label="선생님 목록" aria-busy={Boolean(accessToken) && list.isFetching}>
            <colgroup><col style={{ width: "28%" }} /><col style={{ width: "18%" }} /><col style={{ width: "12%" }} /><col /><col style={{ width: 152 }} /></colgroup>
            <thead><tr><th scope="col">선생님 이름</th><th scope="col">과목</th><th scope="col">층</th><th scope="col">교무실</th><th scope="col">관리</th></tr></thead>
            <tbody>
              {teachers.map((teacher) => (
                <tr key={teacher.teacherId}>
                  <td>{teacher.displayName} 선생님</td>
                  <td>{teacher.subjectName ?? "—"}</td>
                  <td>{teacher.floor === null ? "—" : `${teacher.floor}층`}</td>
                  <td>{teacher.officeName ?? "—"}</td>
                  <td>
                    <EditButton type="button" variant="plain" aria-haspopup="dialog" disabled={removal.isPending}
                      aria-label={`${teacher.displayName} 선생님 정보 수정`} onClick={() => {
                        setStatusMessage("");
                        setTeacherToEdit(teacher);
                      }}>수정</EditButton>
                    <DeleteButton type="button" variant="plain" disabled={removal.isPending}
                      aria-label={`${teacher.displayName} 선생님 정보 삭제`} onClick={() => confirmDeletion(teacher)}>
                      {removal.isPending && removal.variables.teacherId === teacher.teacherId ? "삭제 중" : "삭제"}
                    </DeleteButton>
                  </td>
                </tr>
              ))}
              {teachers.length === 0 && (
                <tr><EmptyCell colSpan={5}>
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
          setStatusMessage(`${displayName} 선생님을 등록했습니다.`);
          setQuery("");
          setFloor("");
          setRegistrationOpen(false);
        }} />}
      {teacherToEdit && <TeacherFormModal key={teacherToEdit.teacherId} teacher={teacherToEdit}
        onClose={() => setTeacherToEdit(null)} onUpdated={(message) => {
          setStatusMessage(message);
          setTeacherToEdit(null);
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
const TeacherStatus = styled.p`
  position: fixed; bottom: calc(64px + env(safe-area-inset-bottom, 0px)); left: 50%; transform: translateX(-50%); z-index: 1000;
  width: max-content; max-width: calc(100vw - 32px); box-sizing: border-box; margin: 0;
  padding: 12px 24px; border-radius: 999px; background: rgba(26, 36, 55, 0.85); color: white;
  font-size: 14px; line-height: 1.5; text-align: center; overflow-wrap: anywhere;
  box-shadow: 0 4px 16px rgba(26, 36, 55, 0.15); pointer-events: none;
  @media (prefers-reduced-motion: no-preference) {
    animation: teacher-status-fade 3s ease both;
    @keyframes teacher-status-fade { 0%, 100% { opacity: 0; } 6%, 92% { opacity: 1; } }
  }
`;
const TableWrapper = styled.div`overflow-x: auto;`;
const Table = styled.table`
  width: 100%; min-width: 560px; border-collapse: collapse; table-layout: fixed; text-align: left;
  th { height: 44px; padding: 0 16px; background: #F5F7FB; color: ${colors.textMuted}; font-weight: 500; font-size: 13px; }
  td { height: 68px; padding: 0 16px; border-bottom: 1px solid ${colors.border}; overflow-wrap: anywhere; }
  td:first-of-type { font-weight: 600; }
  th:last-child, td:last-child { text-align: center; }
  tbody tr:hover { background: #FAFBFE; }
`;
const EmptyCell = styled.td`&& { height: 200px; text-align: center; color: ${colors.textMuted}; font-weight: 400; }`;
const RetryButton = styled(FormButton)`height: 36px; margin-top: 12px;`;
const EditButton = styled(FormButton)`height: 36px; min-width: 48px; padding: 6px 10px; font-size: 13px;`;
const DeleteButton = styled(EditButton)`margin-left: 8px; color: #C9182E;`;
const Total = styled.p`margin-top: 16px; font-size: 12px; color: ${colors.textMuted};`;
