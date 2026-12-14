'use client';

import type { ReactNode } from 'react';
import SettingsHeader from '@/components/settings/SettingsHeader';
import { COMMON_SETTINGS_MESSAGES, SUPPORT_EMAIL } from '@/constants';

function PolicyCard({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="bg-background-normal-normal flex w-full flex-col gap-2 rounded-lg p-4 text-left">
      <h2 className="text-label-normal text-[18px] leading-[1.445] font-semibold tracking-[-0.0072px]">
        {title}
      </h2>
      <div className="text-label-neutral flex flex-col gap-2 [font-feature-settings:'ss10'] text-[15px] leading-[1.6] font-normal tracking-[0.021px] break-keep">
        {children}
      </div>
    </section>
  );
}

export default function PrivacyPolicyScreen() {
  const copy = COMMON_SETTINGS_MESSAGES.privacy;

  return (
    <div className="bg-static-white flex min-h-0 flex-1 flex-col">
      <SettingsHeader title={copy.title} />

      <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto pt-5 pb-8">
        <p className="text-label-alternative [font-feature-settings:'ss10'] text-[13px] leading-[1.385] font-normal tracking-[0.0325px]">
          {copy.effectiveDate}
        </p>

        <PolicyCard title="제 1조 (개인정보의 수집 및 이용)">
          <p>운영자는 서비스 이용에 필요한 최소한의 개인정보만을 수집·이용합니다.</p>

          <p className="font-bold">① 부모 회원</p>
          <p>회원가입 및 식별 (필수)</p>
          <ul className="flex list-disc flex-col gap-2 pl-5">
            <li>소셜 로그인(카카오/네이버/구글)을 통한 부모 회원 가입 및 식별</li>
            <li>수집 항목 : 소셜 로그인 고유 식별값 및 동의한 계정 정보</li>
            <li>
              제공받는 방법 : 부모 회원이 소셜 로그인 시 동의한 항목을 해당 소셜 로그인 제공
              사업자로부터 제공받음
            </li>
            <li>
              보유·이용 기간 : 회원 탈퇴 시까지 (단, 관계 법령에 따라 보존이 필요한 경우 해당
              기간까지)
            </li>
          </ul>

          <p>프로필 관리 (필수)</p>
          <ul className="flex list-disc flex-col gap-2 pl-5">
            <li>수집 항목 : [필수] 닉네임 / [선택] 프로필 이미지</li>
            <li>보유·이용 기간 : 회원 탈퇴 시까지</li>
          </ul>

          <p className="font-bold">② 자녀 이용자(부모 회원의 초대 코드 연동을 통해 이용)</p>
          <p>자녀 프로필 등록 및 초대 코드 연동 (필수)</p>
          <ul className="flex list-disc flex-col gap-2 pl-5">
            <li>
              수집 항목 : 자녀 이용자 별명, 초대 코드, 초대 코드 연동 일시 및 연결 상태 / [선택]
              프로필 이미지
            </li>
            <li>초대 코드는 발급 후 48시간 동안 유효합니다.</li>
            <li>
              보유·이용 기간 : 자녀 프로필과 연결 기록은 프로필 삭제 또는 부모 회원 탈퇴 시까지
              보유합니다. 만료된 초대 코드는 유효 기간 48시간 경과 시 자동 만료·파기됩니다. 자녀
              이용자 프로필 삭제 또는 부모 회원 탈퇴 시 관련 정보 일체는 즉시 파기됩니다.
            </li>
            <li>
              운영자는 자녀 이용자의 실명, 이메일, 휴대전화번호, 생년월일을 수집하지 않으며, 자녀
              이용자의 별명에도 실명, 학교명, 전화번호, 주소 등 자녀를 식별할 수 있는 정보를
              입력하지 않도록 안내합니다.
            </li>
          </ul>

          <p className="font-bold">③ 부모 회원과 자녀 이용자 공통 서비스 이용</p>
          <p>할 일 및 보상 서비스 제공 (필수)</p>
          <ul className="flex list-disc flex-col gap-2 pl-5">
            <li>
              수집 항목 : 할 일 등록·요청·수행·승인·반려 내역(자녀가 요청한 할 일, 인증 메시지,
              피드백 포함), 포인트 적립·차감 내역, 쿠폰 등록 정보(쿠폰 이름, 사용 조건, 쿠폰 이미지)
              및 교환·수령 확인 내역, 캐릭터 성장 상태(경험치), 소품 지급·착용 내역
            </li>
            <li>
              보유·이용 기간 : 부모 회원 탈퇴 시까지 보유합니다. 자녀 프로필을 먼저 삭제하는 경우
              해당 프로필에 연결된 이용 기록을 파기합니다.
            </li>
          </ul>

          <p>할 일 인증 사진 처리 (필수)</p>
          <ul className="flex list-disc flex-col gap-2 pl-5">
            <li>수집 항목 : 인증 사진 (카메라 촬영 사진, 할 일당 한 장), 인증 메시지(선택)</li>
            <li>
              보유·이용 기간 : 승인·미승인·반려 여부와 관계없이 미션 마감일 경과 후 30일이 지나면
              서버에서 자동으로 삭제됩니다. (단, 자녀 프로필 삭제와 부모 회원 탈퇴가 먼저 이루어지면
              해당 시점에 파기합니다.)
            </li>
            <li>
              인증 사진에는 얼굴, 이름표, 학교명, 주소, 전화번호 등이 보이지 않도록 촬영하도록
              안내하며, 다른 사람의 개인정보를 정당한 근거 없이 등록해서는 안 됩니다.
            </li>
          </ul>

          <p>알림 발송 및 서비스 안정화 (필수)</p>
          <ul className="flex list-disc flex-col gap-2 pl-5">
            <li>수집 항목 : 앱 푸시 알림 토큰, 기기 OS 정보, 접속 로그</li>
            <li>
              보유·이용 기간 : 푸시 알림 토큰·기기 OS 정보는 회원 탈퇴 시까지 / 접속 로그는 수집 후
              7일
            </li>
          </ul>

          <p className="font-bold">④ 고객 문의 및 신고 (문의·신고 시)</p>
          <ul className="flex list-disc flex-col gap-2 pl-5">
            <li>문의, 오류 신고, 이의 제기 접수 및 처리</li>
            <li>
              수집 항목 : 회신 연락처, 문의·신고·이의 제기 내용 및 첨부 자료, 처리 내역(콘텐츠 접근
              제한·삭제, 이용 제한 등 조치 내역)
            </li>
            <li>
              보유·이용 기간 : 처리 완료 후 1개월간 보관 후 지체 없이 파기 (단, 관계 법령에 따라
              보존이 필요한 경우 해당 기간까지)
            </li>
          </ul>
        </PolicyCard>

        <PolicyCard title="제 2조 (민감정보의 처리)">
          <p>
            운영자는 사상·신념, 정치적 견해, 건강, 성생활, 유전정보, 범죄경력 등 「개인정보 보호법」
            제23조에 따른 민감정보를 수집하지 않습니다.
          </p>
        </PolicyCard>

        <PolicyCard title="제 3조 (만 14세 미만 아동의 개인정보 처리 및 보호)">
          <p>
            ① 우가차차 앱의 회원가입은 법정대리인이거나 법정대리인으로부터 동의를 받은 만 14세
            이상의 회원만 가능하며, 만 14세 미만 아동은 부모 회원으로 직접 가입할 수 없습니다.
          </p>
          <p>
            ② 자녀는 별도의 회원가입 없이 부모 회원이 자신의 계정에서 자녀 프로필을 생성하고 발급한
            초대 코드를 자녀 기기에 입력하여 비회원으로 서비스를 이용합니다.
          </p>
          <p>
            ③ 부모 회원은 본인의 회원가입 및 자녀 프로필 등록·초대 코드 발급 과정에서 자신이 해당
            자녀의 보호자(법정대리인)임을 확인하고, 자녀의 서비스 이용에 따른 정보 처리에 동의해야
            합니다.
          </p>
          <p>
            부모 회원은 해당 자녀의 법정대리인이거나 법정대리인으로부터 자녀 프로필 등록 및 계정
            연결·관리 권한을 받은 경우에 자녀 프로필을 등록할 수 있습니다. 운영자는 만 14세 미만
            아동의 개인정보 처리에 관하여 관계 법령에 따른 동의가 필요한 경우, 법정대리인의 동의를
            받고 동의 여부를 확인합니다.
          </p>
        </PolicyCard>

        <PolicyCard title="제 4조 (개인정보 자동수집 장치의 설치·운영 및 거부)">
          <p>
            ① 운영자는 서비스의 안정적 운영, 오류 분석 및 할 일 알림 발송을 위해 기기 OS 정보, 푸시
            알림 토큰 및 접속 로그를 자동으로 수집합니다.
          </p>
          <p>
            ② 회원은 모바일 기기의 설정 메뉴에서 푸시 알림 수신을 언제든지 거부할 수 있습니다.
            알림을 거부하면 할 일 진행 상황 안내를 받지 못할 수 있습니다.
          </p>
          <p>③ 운영자는 광고 식별자를 수집하지 않습니다.</p>
        </PolicyCard>

        <PolicyCard title="제 5조 (개인정보의 보유·이용기간 및 파기)">
          <p>
            ① 운영자는 개인정보 보유기간의 경과, 처리목적 달성, 회원 탈퇴 등 개인정보가 불필요하게
            되었을 때에는 지체 없이 해당 개인정보를 파기합니다.
          </p>
          <p>② 서비스 특성에 따른 파기 기준은 다음과 같습니다.</p>
          <ul className="flex list-disc flex-col gap-2 pl-5">
            <li>
              부모 회원 탈퇴 시 : 부모 계정 정보와 연결된 자녀 프로필 및 이용 기록을 파기합니다.
              법령에 따라 보관해야 하는 정보는 제3항에 따릅니다.
            </li>
            <li>
              자녀 프로필 삭제 시 : 자녀 프로필, 연결 기록, 할 일 내역, 인증 사진 및 메시지,
              포인트·캐릭터 데이터와 쿠폰 교환 내역 등 해당 프로필에 연결된 개인정보를 파기합니다.
            </li>
            <li>
              초대 코드 연동 해제 : 해당 자녀 기기와의 연동(연결 상태)만 즉시 종료됩니다. 자녀
              기기에서는 더 이상 해당 프로필로 접속·이용할 수 없지만, 부모 계정에 생성된 자녀 프로필
              자체와 기존 활동 내역은 남아 있어 새 초대 코드를 발급해 다시 연결할 수 있습니다.
            </li>
            <li>
              미션 인증 사진 : 승인·미승인·반려 여부와 관계없이 미션 마감일 경과 후 30일이 지나면
              서버에서 자동으로 삭제됩니다. 단, 자녀 프로필 삭제 또는 부모 회원 탈퇴가 먼저
              이루어지면 해당 프로필에 연결된 인증 사진과 메시지를 파기합니다.
            </li>
            <li>서비스 접속 로그 : 수집 후 7일이 지나면 자동으로 삭제됩니다.</li>
            <li>
              운영자는 부모 회원 탈퇴 또는 자녀 프로필 삭제 전에 삭제 대상과 인증 사진, 할 일 기록,
              잔여 포인트 및 교환한 쿠폰의 처리 방법을 안내합니다.
            </li>
            <li>문의·신고 및 이의 제기 기록 : 제1조④의 보유기간이 적용됩니다.</li>
          </ul>
          <p>
            ③ 파기 방법 : 전자적 파일 형태로 기록·저장된 개인정보는 기록을 재생할 수 없도록 영구
            삭제합니다. 법령에 따라 보관해야 하는 정보가 있는 경우에는 다른 개인정보와 분리하여
            보관하고 보존 기간이 끝나면 파기합니다.
          </p>
        </PolicyCard>

        <PolicyCard title="제 6조 (개인정보 처리 위탁 및 국외 이전)">
          <p>
            ① 운영자는 원활한 서비스 제공을 위하여 아래와 같이 개인정보 처리 업무를 위탁하고
            있습니다.
          </p>
          <p className="font-semibold">Amazon Web Services, Inc.</p>
          <ul className="flex list-disc flex-col gap-2 pl-5">
            <li>위탁업무 : 서비스 데이터베이스 및 할 일 인증 사진 서버 보관·운영</li>
            <li>보관 위치 : 대한민국(서울 리전)</li>
            <li>보유 및 이용기간 : 회원 탈퇴 시 또는 위탁계약 종료 시까지</li>
          </ul>
          <p>② 개인정보 국외 이전</p>
          <p className="font-semibold">Google LLC (Firebase)</p>
          <ul className="flex list-disc flex-col gap-2 pl-5">
            <li>이전되는 개인정보 항목 : 앱 푸시 알림 토큰, 기기 OS 정보</li>
            <li>이전 국가, 시기 및 방법 : 미국 / 서비스 이용 시 수시로 / 암호화된 네트워크 전송</li>
            <li>이전받는 자 : Google LLC</li>
            <li>
              이전받는 자의 이용 목적 및 보유·이용기간 : 앱 푸시 알림 발송 / 회원 탈퇴 시 또는
              위탁계약 종료 시까지
            </li>
            <li>
              이전 거부 방법·절차 및 거부 효과 : 모바일 기기 설정에서 우가차차 앱 푸시 알림을 끄거나
              회원 탈퇴를 통해 거부할 수 있으며, 푸시 알림 수신 거부 시 할 일 진행 상황 알림 안내를
              받지 못할 수 있습니다.
            </li>
          </ul>
          <p>
            ③ 운영자는 위탁계약 체결 시 「개인정보 보호법」 제26조에 따라 위탁업무 수행목적 외
            개인정보 처리금지, 기술적·관리적 보호조치 등에 관한 사항을 문서에 명시하고
            관리·감독합니다.
          </p>
        </PolicyCard>

        <PolicyCard title="제 7조 (개인정보의 제3자 제공)">
          <p>
            ① 운영자는 이용자의 개인정보를 제1조에서 명시한 범위 내에서만 처리하며, 이용자의 동의나
            법령의 특별한 규정이 있는 경우를 제외하고는 개인정보를 제3자에게 제공하지 않습니다.
          </p>
          <p>② 관계 법령에 의거 사전 동의 없이 제3자에게 제공되는 정보는 다음과 같습니다.</p>
          <ul className="flex list-disc flex-col gap-2 pl-5">
            <li>
              통계작성, 학술연구 또는 시장조사를 위하여 필요한 경우로서 특정 개인을 식별할 수 없는
              형태로 제공하는 경우
            </li>
            <li>관계 법령에 의하여 국가기관으로부터 요구받은 경우</li>
            <li>범죄에 대한 수사상의 목적이 있거나 관계 기관의 적법한 요청이 있는 경우</li>
            <li>
              재난, 감염병, 급박한 생명·신체 위험을 초래하는 사건·사고 등 긴급상황이 발생하여
              관계기관에 제공이 필요한 경우
            </li>
          </ul>
        </PolicyCard>

        <PolicyCard title="제 8조 (개인정보의 안전성 확보조치)">
          <p>
            ① 운영자는 이용자의 개인정보가 분실, 도난, 유출, 변조 또는 훼손되지 않도록 다음과 같은
            조치를 취하고 있습니다.
          </p>
          <ul className="flex list-disc flex-col gap-2 pl-5">
            <li>개인정보 취급 인원의 최소화</li>
            <li>통신 구간 암호화(HTTPS/TLS) 및 인증 사진에 대한 접근 통제</li>
            <li>접근권한 관리 및 접속기록 보관</li>
          </ul>
          <p>
            ② 인증 사진과 인증 메시지는 제출한 자녀 기기와 해당 자녀에게 연결된 부모 회원에게
            표시됩니다. 운영자는 아동의 안전이나 타인의 권리 보호 등 필요한 범위에서 해당 콘텐츠를
            확인할 수 있습니다.
          </p>
        </PolicyCard>

        <PolicyCard title="제 9조 (이용자 및 보호자의 권리와 그 행사 방법)">
          <p>
            ① 부모 회원은 본인의 개인정보에 대한 열람, 정정, 삭제, 처리정지 등을 요청할 수 있으며,
            앱에서 연결된 자녀 프로필을 관리하거나 삭제할 수 있습니다.
          </p>
          <p>② 권리 행사 방법은 다음과 같습니다.</p>
          <ul className="flex list-disc flex-col gap-2 pl-5">
            <li>
              프로필(닉네임·이미지) 수정 : 부모 회원 앱 내 설정 &gt; 프로필 편집 (※ 자녀 기기에서는
              수정 불가)
            </li>
            <li>할 일 및 인증 사진 삭제 : 앱 내 해당 할 일 상세 화면에서 직접 삭제</li>
            <li>
              초대 코드 연동 해제 및 자녀 프로필 삭제 : 부모 회원 앱 내 설정 &gt; 계정 관리 &gt;
              가족 연결 관리 &gt; 연결 해제 / 자녀 프로필 삭제
            </li>
            <li>
              회원 탈퇴(전체 데이터 일괄 파기) : 부모 회원 앱 내 설정 &gt; 계정 관리 &gt; 회원 탈퇴
            </li>
            <li>
              부모 회원 계정 로그아웃 : 부모 회원 앱 내 설정 &gt; 계정 관리 &gt; 로그아웃 (언제든
              다시 로그인이 가능합니다.)
            </li>
            <li>
              문의 및 신고 :{' '}
              <a href={`mailto:${SUPPORT_EMAIL}`} className="underline">
                {SUPPORT_EMAIL}
              </a>
            </li>
          </ul>
          <p>
            ③ 부모 회원은 개인정보 보호책임자에게 이메일로 권리 행사를 요청할 수 있습니다. 만 14세
            미만 자녀 이용자의 법정대리인도 같은 방법으로 해당 자녀의 개인정보에 대한 열람, 정정,
            삭제, 처리정지 등을 요청할 수 있습니다.
          </p>
        </PolicyCard>

        <PolicyCard title="제 10조 (개인정보 보호책임자 및 권익침해 구제방법)">
          <p>
            ① 운영자는 개인정보 처리에 관한 업무를 총괄해서 책임지고, 개인정보 처리와 관련한
            이용자의 불만처리 및 피해구제 등을 위하여 아래와 같이 개인정보 보호책임자를 지정하고
            있습니다.
          </p>
          <ul className="flex list-disc flex-col gap-2 pl-5">
            <li>담당 부서 : 개인정보 보호 담당</li>
            <li>담당자 : 서비스 운영자</li>
            <li>
              연락처 :{' '}
              <a href={`mailto:${SUPPORT_EMAIL}`} className="underline">
                {SUPPORT_EMAIL}
              </a>
            </li>
          </ul>
          <p>② 권익침해 구제가 필요하시면 아래 기관에 문의하실 수 있습니다.</p>
          <ul className="flex list-disc flex-col gap-2 pl-5">
            <li>
              개인정보 침해신고센터 : (국번없이) 118 /{' '}
              <a
                href="https://privacy.kisa.or.kr/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline"
              >
                privacy.kisa.or.kr
              </a>
            </li>
            <li>
              개인정보 분쟁조정위원회 : (국번없이) 1833-6972 /{' '}
              <a
                href="https://www.kopico.go.kr/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline"
              >
                www.kopico.go.kr
              </a>
            </li>
            <li>
              대검찰청 사이버수사과 : (국번없이) 1301 /{' '}
              <a
                href="https://www.spo.go.kr/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline"
              >
                www.spo.go.kr
              </a>
            </li>
            <li>
              경찰청 사이버수사국 : (국번없이) 182 /{' '}
              <a
                href="https://ecrm.police.go.kr/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline"
              >
                ecrm.police.go.kr
              </a>
            </li>
          </ul>
        </PolicyCard>

        <PolicyCard title="제 11조 (개인정보 처리방침의 변경)">
          <p>
            ① 운영자가 개인정보 처리방침을 변경할 때에는 변경 내용, 변경 이유, 시행일을 시행일 최소
            7일 전부터 서비스에 공지합니다.
          </p>
          <p>
            ② 회원의 권리에 중대한 불리한 변경이 발생하는 경우에는 최소 30일 전에 공지하고, 서비스
            내 알림 등 회원이 확인할 수 있는 수단으로 개별 안내합니다.
          </p>
        </PolicyCard>
      </div>
    </div>
  );
}
