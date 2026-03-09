import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default function Terms() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="py-16">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mx-auto max-w-3xl"
          >
            <Button variant="ghost" size="sm" asChild className="mb-6">
              <Link to="/">
                <ArrowLeft className="mr-2 h-4 w-4" />
                홈으로 돌아가기
              </Link>
            </Button>

            <h1 className="mb-4 text-4xl font-bold">이용약관</h1>
            <p className="mb-8 text-muted-foreground">
              최종 수정일: 2026년 2월 5일
            </p>

            <article className="prose prose-neutral dark:prose-invert max-w-none">
              <section className="mb-8">
                <h2 className="text-2xl font-semibold mb-4">제1조 (목적)</h2>
                <p className="text-muted-foreground leading-relaxed">
                  이 약관은 Tech-Speaker (이하 "회사")가 제공하는 논문 분석 및 AI 브리핑 서비스 
                  (이하 "서비스")의 이용 조건 및 절차, 이용자와 회사의 권리, 의무 및 책임 사항과 
                  기타 필요한 사항을 규정함을 목적으로 합니다.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold mb-4">제2조 (정의)</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  이 약관에서 사용하는 용어의 정의는 다음과 같습니다:
                </p>
                <ol className="list-decimal list-inside space-y-2 text-muted-foreground">
                  <li><strong>"서비스"</strong>란 회사가 제공하는 논문 분석, AI 브리핑 생성, AI 어시스턴트 등의 기능을 말합니다.</li>
                  <li><strong>"이용자"</strong>란 이 약관에 따라 회사가 제공하는 서비스를 받는 회원 및 비회원을 말합니다.</li>
                  <li><strong>"회원"</strong>이란 회사에 개인정보를 제공하여 회원등록을 한 자로서, 서비스를 계속적으로 이용할 수 있는 자를 말합니다.</li>
                  <li><strong>"브리핑"</strong>이란 AI가 논문을 분석하여 생성한 요약 및 설명 콘텐츠를 말합니다.</li>
                </ol>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold mb-4">제3조 (약관의 효력 및 변경)</h2>
                <ol className="list-decimal list-inside space-y-2 text-muted-foreground">
                  <li>이 약관은 서비스 화면에 게시하거나 기타의 방법으로 이용자에게 공지함으로써 효력이 발생합니다.</li>
                  <li>회사는 필요한 경우 관련 법령을 위반하지 않는 범위에서 이 약관을 변경할 수 있습니다.</li>
                  <li>변경된 약관은 적용일자 및 변경사유를 명시하여 현행 약관과 함께 서비스 화면에 그 적용일자 7일 이전부터 적용일자 전일까지 공지합니다.</li>
                  <li>이용자가 변경된 약관에 동의하지 않는 경우 이용 계약을 해지할 수 있으며, 변경된 약관의 효력 발생일 이후에도 서비스를 계속 이용하는 경우 약관의 변경 사항에 동의한 것으로 간주합니다.</li>
                </ol>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold mb-4">제4조 (이용 계약의 체결)</h2>
                <ol className="list-decimal list-inside space-y-2 text-muted-foreground">
                  <li>이용 계약은 이용자가 약관의 내용에 대하여 동의를 하고 회원가입 신청을 한 후 회사가 이를 승낙함으로써 체결됩니다.</li>
                  <li>회사는 다음 각 호에 해당하는 신청에 대하여는 승낙을 하지 않거나 사후에 이용 계약을 해지할 수 있습니다:
                    <ul className="list-disc list-inside ml-4 mt-2 space-y-1">
                      <li>타인의 명의를 도용한 경우</li>
                      <li>허위의 정보를 기재하거나 회사가 요청하는 내용을 기재하지 않은 경우</li>
                      <li>관련 법령에 위반되거나 사회의 안녕과 질서, 미풍양속을 저해할 목적으로 신청한 경우</li>
                      <li>기타 회사가 정한 이용 신청 요건이 미비된 경우</li>
                    </ul>
                  </li>
                </ol>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold mb-4">제5조 (서비스의 제공)</h2>
                <ol className="list-decimal list-inside space-y-2 text-muted-foreground">
                  <li>회사는 다음과 같은 서비스를 제공합니다:
                    <ul className="list-disc list-inside ml-4 mt-2 space-y-1">
                      <li>논문 업로드 및 저장</li>
                      <li>AI 기반 논문 분석 및 브리핑 생성</li>
                      <li>AI 어시스턴트와의 대화형 Q&A</li>
                      <li>연구 관리 및 분석 도구</li>
                      <li>기타 회사가 추가 개발하거나 제휴를 통해 제공하는 서비스</li>
                    </ul>
                  </li>
                  <li>서비스는 연중무휴, 1일 24시간 제공함을 원칙으로 합니다. 다만, 시스템 정기점검, 증설 및 교체, 기타 운영상의 이유로 서비스가 일시 중단될 수 있습니다.</li>
                </ol>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold mb-4">제6조 (유료 서비스)</h2>
                <ol className="list-decimal list-inside space-y-2 text-muted-foreground">
                  <li>회사는 무료 서비스 외에 유료 서비스(Pro, Enterprise 플랜)를 제공합니다.</li>
                  <li>이용자는 회사가 정한 결제 수단을 통해 유료 서비스를 이용할 수 있습니다.</li>
                  <li>유료 서비스의 결제 금액은 서비스 화면에 게시된 가격에 따릅니다.</li>
                  <li>구독 서비스는 해지 전까지 자동으로 갱신되며, 갱신일 최소 24시간 전에 해지하지 않으면 자동 결제됩니다.</li>
                  <li>환불은 결제일로부터 14일 이내에 요청한 경우에 한하여 전액 환불됩니다.</li>
                </ol>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold mb-4">제7조 (이용자의 의무)</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  이용자는 다음 행위를 하여서는 안 됩니다:
                </p>
                <ol className="list-decimal list-inside space-y-2 text-muted-foreground">
                  <li>가입 신청 또는 정보 변경 시 허위 내용을 등록하는 행위</li>
                  <li>타인의 정보를 도용하는 행위</li>
                  <li>회사 또는 제3자의 지적재산권을 침해하는 행위</li>
                  <li>서비스를 이용하여 얻은 정보를 회사의 사전 승낙 없이 상업적으로 이용하는 행위</li>
                  <li>서비스 운영을 방해하거나 시스템에 부하를 주는 행위</li>
                  <li>자동화된 수단을 이용하여 서비스에 접근하는 행위 (API 제공 시 제외)</li>
                  <li>기타 관련 법령에 위반되는 행위</li>
                </ol>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold mb-4">제8조 (회사의 의무)</h2>
                <ol className="list-decimal list-inside space-y-2 text-muted-foreground">
                  <li>회사는 관련 법령과 이 약관이 금지하거나 미풍양속에 반하는 행위를 하지 않으며, 계속적이고 안정적으로 서비스를 제공하기 위하여 최선을 다하여 노력합니다.</li>
                  <li>회사는 이용자가 안전하게 서비스를 이용할 수 있도록 개인정보 보호를 위해 보안 시스템을 갖추어야 하며, 개인정보처리방침을 공시하고 준수합니다.</li>
                  <li>회사는 서비스 이용과 관련하여 이용자로부터 제기된 의견이나 불만이 정당하다고 인정할 경우 적절한 조치를 취합니다.</li>
                </ol>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold mb-4">제9조 (지적재산권)</h2>
                <ol className="list-decimal list-inside space-y-2 text-muted-foreground">
                  <li>서비스 및 관련 소프트웨어에 대한 지적재산권은 회사에 귀속됩니다.</li>
                  <li>이용자가 업로드한 논문의 저작권은 해당 논문의 원저작자에게 있습니다.</li>
                  <li>AI가 생성한 브리핑에 대한 권리는 해당 브리핑을 요청한 이용자에게 귀속되며, 이용자는 이를 자유롭게 활용할 수 있습니다.</li>
                  <li>회사는 이용자가 업로드한 논문을 AI 모델 학습에 사용하지 않습니다.</li>
                </ol>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold mb-4">제10조 (면책조항)</h2>
                <ol className="list-decimal list-inside space-y-2 text-muted-foreground">
                  <li>회사는 천재지변, 전쟁, 기간통신사업자의 서비스 중지 등 불가항력으로 인하여 서비스를 제공할 수 없는 경우 책임이 면제됩니다.</li>
                  <li>회사는 이용자의 귀책사유로 인한 서비스 이용 장애에 대하여 책임이 없습니다.</li>
                  <li>AI가 생성한 브리핑 및 답변의 정확성, 완전성, 신뢰성에 대해 회사는 보증하지 않습니다. 이용자는 브리핑의 내용을 참고 자료로만 활용해야 하며, 중요한 결정에 앞서 원본 논문을 직접 확인해야 합니다.</li>
                  <li>회사는 이용자가 서비스를 이용하여 기대하는 수익을 얻지 못한 것에 대하여 책임을 지지 않습니다.</li>
                </ol>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold mb-4">제11조 (계약 해지)</h2>
                <ol className="list-decimal list-inside space-y-2 text-muted-foreground">
                  <li>이용자는 언제든지 서비스 내 설정 메뉴 또는 고객센터를 통하여 이용 계약 해지를 신청할 수 있습니다.</li>
                  <li>회사는 이용자가 이 약관을 위반한 경우, 사전 통지 후 이용 계약을 해지할 수 있습니다. 다만, 위반 행위가 중대한 경우 즉시 해지할 수 있습니다.</li>
                  <li>계약 해지 시 이용자의 데이터는 관련 법령 및 개인정보처리방침에 따라 처리됩니다.</li>
                </ol>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold mb-4">제12조 (분쟁 해결)</h2>
                <ol className="list-decimal list-inside space-y-2 text-muted-foreground">
                  <li>회사와 이용자 간에 발생한 분쟁에 관한 소송은 대한민국 법을 준거법으로 합니다.</li>
                  <li>회사와 이용자 간에 발생한 분쟁에 관한 소송의 관할법원은 서울중앙지방법원으로 합니다.</li>
                </ol>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold mb-4">부칙</h2>
                <p className="text-muted-foreground leading-relaxed">
                  이 약관은 2026년 2월 5일부터 시행합니다.
                </p>
              </section>
            </article>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
