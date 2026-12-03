import styled from "@emotion/styled";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useRef, useState } from "react";
import type { MouseEvent } from "react";
import { useNavigate } from "react-router-dom";
import { adminSchoolQueryKey, getAdminSchool } from "../../../entities/school";
import Card from "../../../shared/Card";
import PageHeading from "../../../shared/PageHeading";
import { FormButton } from "../../../shared/FormControls";
import { clearAdminSession, readAdminSession } from "../../../shared/model/adminSession";
import { colors } from "../../../shared/styles/colors";
import { useStatusToast } from "../../../shared/useStatusToast";
import PasswordDialog from "./PasswordDialog";

export default function MyPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const adminName = readAdminSession()?.name;
  const school = useQuery({ queryKey: adminSchoolQueryKey, queryFn: ({ signal }) => getAdminSchool(signal) });
  const schoolCode = school.data?.inviteCode;
  const { toast, setStatusMessage } = useStatusToast();
  const [passwordDialogOpen, setPasswordDialogOpen] = useState(false);
  const [copyStatus, setCopyStatus] = useState("");
  const copyMenu = useRef<HTMLDivElement>(null);
  const codeTrigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!copyStatus) return;

    const timeout = window.setTimeout(() => setCopyStatus(""), 3000);
    return () => window.clearTimeout(timeout);
  }, [copyStatus]);

  function positionCopyMenu(event: MouseEvent<HTMLButtonElement>) {
    setCopyStatus("");

    const trigger = event.currentTarget.getBoundingClientRect();
    const activatedWithPointer = event.detail > 0;
    const x = activatedWithPointer ? event.clientX : trigger.left + trigger.width / 2;
    const y = activatedWithPointer ? event.clientY : trigger.bottom;

    copyMenu.current?.style.setProperty("--copy-menu-x", `${x}px`);
    copyMenu.current?.style.setProperty("--copy-menu-y", `${y}px`);
  }

  async function copySchoolCode() {
    copyMenu.current?.hidePopover();
    codeTrigger.current?.focus();
    if (!schoolCode) return;
    try {
      await navigator.clipboard.writeText(schoolCode);
      setCopyStatus("복사 되었습니다");
    } catch {
      setCopyStatus("학교 코드를 복사하지 못했습니다.");
    }
  }

  return (
    <Page>
      <PageHeading title="설정" description="내 계정을 관리하고 학교 코드를 확인하세요." />

      <Panel aria-labelledby="my-info-title">
        <h2 id="my-info-title">내 정보</h2>
        <ReadOnlyValue>
          <span>{adminName}</span>
          <span>변경 불가</span>
        </ReadOnlyValue>
      </Panel>

      <Panel aria-labelledby="password-title">
        <ActionRow>
          <div>
            <h2 id="password-title">비밀번호 재설정</h2>
            <Description>새로운 비밀번호로 변경할 수 있어요.</Description>
          </div>
          <ActionButton type="button" onClick={() => setPasswordDialogOpen(true)}>
            비밀번호 재설정
          </ActionButton>
        </ActionRow>
      </Panel>

      <Panel aria-labelledby="school-code-title">
        <h2 id="school-code-title">학교 코드</h2>
        <Description>소속 학교의 코드를 확인하세요.</Description>
        <div>
          {schoolCode ? <CodeButton ref={codeTrigger} type="button" popoverTarget="my-page-copy"
            aria-label={`학교 코드 ${schoolCode}, 복사 메뉴`} onClick={positionCopyMenu}>
            <strong>{schoolCode}</strong>
          </CodeButton> : <Description role="status">
            {school.isError ? "학교 코드를 불러오지 못했어요. 잠시 후 다시 시도해 주세요." : "학교 코드를 불러오는 중입니다."}
          </Description>}
          <CopyMenu ref={copyMenu} id="my-page-copy" popover="auto">
            <PopoverButton type="button" onClick={copySchoolCode}>복사하기</PopoverButton>
          </CopyMenu>
        </div>
      </Panel>

      <Footer>
        <LogoutButton type="button" onClick={() => {
          clearAdminSession();
          queryClient.clear();
          navigate("/login", { replace: true });
        }}>로그아웃</LogoutButton>
      </Footer>

      <CopyStatus role="status">{copyStatus}</CopyStatus>
      {toast}
      {passwordDialogOpen && (
        <PasswordDialog onClose={() => setPasswordDialogOpen(false)} onChanged={setStatusMessage} />
      )}
    </Page>
  );
}

const Page = styled.div`
  display: grid;
  gap: 22px;
  padding-bottom: 24px;

  h2 { font-size: 17px; line-height: 1.4; }

  @media (max-width: 700px) { gap: 16px; }
`;

const Panel = styled(Card)`
  padding: 18px 24px;
  @media (max-width: 700px) { padding: 16px; }
`;

const Description = styled.p`
  margin-top: 6px;
  color: ${colors.textMuted};
  font-size: 13px;
  line-height: 1.55;
`;

const ReadOnlyValue = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 4px 12px;
  min-height: 40px;
  margin-top: 12px;
  padding: 7px 14px;
  background: ${colors.background};
  border: 1px solid #d6e0f2;
  border-radius: 7px;
  color: ${colors.textMuted};
  font-size: 14px;

  span + span { font-size: 12px; }
  strong { color: ${colors.text}; font-size: 17px; }
`;

const ActionRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  min-height: 70px;
`;

const Popover = styled.div`
  margin: 0;
  inset: auto;
  padding: 6px;
  border: 1px solid #d6e0f2;
  border-radius: 7px;
  background: ${colors.surface};
  color: ${colors.text};
`;

const PopoverButton = styled.button`
  width: 100%;
  min-height: 42px;
  padding: 8px 12px;
  border: 0;
  border-radius: 4px;
  background: transparent;
  text-align: left;
  font-size: 13px;
  cursor: pointer;

  &:hover, &:focus-visible, &[aria-pressed="true"] {
    background: ${colors.primarySoft};
    color: ${colors.primary};
  }
  &:focus-visible { outline-offset: -3px; }
`;

const CodeButton = styled(ReadOnlyValue.withComponent("button"))`
  width: 100%;
  text-align: left;
  cursor: pointer;
`;

const CopyMenu = styled(Popover)`
  --copy-menu-width: min(166px, calc(100% - 16px));
  position: fixed;
  top: clamp(8px, calc(var(--copy-menu-y) + 8px), calc(100dvh - 64px));
  left: clamp(8px, calc(var(--copy-menu-x) - var(--copy-menu-width) / 2), calc(100% - var(--copy-menu-width) - 8px));
  width: var(--copy-menu-width);
  background: ${colors.background};
`;

const CopyStatus = styled.p`
  position: fixed;
  left: 50%;
  bottom: calc(52px + env(safe-area-inset-bottom, 0px));
  z-index: 5;
  transform: translateX(-50%);
  width: fit-content;
  max-width: calc(100% - 32px);
  padding: 5.51px 13.23px;
  border-radius: 999px;
  background: rgb(173 204 255 / 42%);
  box-shadow: inset 0 0 0 1px rgb(53 99 243 / 30%);
  color: #163772;
  font-size: 14.33px;
  line-height: 1.5;
  text-align: center;
  pointer-events: none;

  &:empty { padding: 0; }
`;

const ActionButton = styled(FormButton)`
  width: min(100%, 162px);
  height: auto;
  min-height: 40px;
  padding: 7px 10px;
  font-size: 13px;
  &[aria-disabled="true"] { cursor: not-allowed; }
`;

const Footer = styled.footer`
  display: flex;
  justify-content: flex-end;
  margin-top: 14px;
  padding-top: 20px;
  border-top: 1px solid ${colors.border};
`;

const LogoutButton = styled(ActionButton)`
  min-height: 44px;
  border-color: #d92339;
  background: ${colors.surface};
  color: #c9182e;
  &:hover { background: #ffedef; }
`;
