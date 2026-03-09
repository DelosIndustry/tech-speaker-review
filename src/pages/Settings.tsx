import { useState } from "react";
import { motion } from "framer-motion";
import { 
  User, 
  Bell, 
  CreditCard, 
  Shield, 
  Palette, 
  Globe,
  Save,
  Loader2,
  Check,
  Moon,
  Sun,
  ChevronRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { DashboardSidebar } from "@/components/dashboard/DashboardSidebar";
import { useAuthStore } from "@/store/authStore";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import { Link } from "react-router-dom";

const settingsSections = [
  { id: "profile", label: "프로필", icon: User },
  { id: "notifications", label: "알림", icon: Bell },
  { id: "subscription", label: "구독", icon: CreditCard },
  { id: "appearance", label: "테마", icon: Palette },
  { id: "language", label: "언어", icon: Globe },
  { id: "security", label: "보안", icon: Shield },
];

export default function Settings() {
  const { user } = useAuthStore();
  const { toast } = useToast();
  const [activeSection, setActiveSection] = useState("profile");
  const [isSaving, setIsSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  // Form states
  const [profileForm, setProfileForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
    organization: "",
    bio: "",
  });

  const [notifications, setNotifications] = useState({
    emailDigest: true,
    paperComplete: true,
    weeklyReport: false,
    marketing: false,
  });

  const [appearance, setAppearance] = useState({
    theme: "system",
    fontSize: "medium",
    compactMode: false,
  });

  const [language, setLanguage] = useState("ko");

  const handleSave = async () => {
    setIsSaving(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsSaving(false);
    setSaved(true);
    toast({
      title: "설정이 저장되었습니다",
      description: "변경사항이 성공적으로 적용되었습니다.",
    });
    setTimeout(() => setSaved(false), 2000);
  };

  const renderContent = () => {
    switch (activeSection) {
      case "profile":
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold mb-1">프로필 정보</h3>
              <p className="text-sm text-muted-foreground">
                다른 사용자에게 표시되는 정보를 관리합니다.
              </p>
            </div>
            
            <div className="flex items-center gap-6">
              <div className="h-20 w-20 rounded-full bg-primary flex items-center justify-center text-2xl font-bold text-primary-foreground">
                {user?.name?.charAt(0) || "U"}
              </div>
              <div>
                <Button variant="outline" size="sm">프로필 사진 변경</Button>
                <p className="text-xs text-muted-foreground mt-1">JPG, PNG, GIF 최대 2MB</p>
              </div>
            </div>

            <Separator />

            <div className="grid gap-4">
              <div className="grid gap-2">
                <Label htmlFor="name">이름</Label>
                <Input
                  id="name"
                  value={profileForm.name}
                  onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                  placeholder="이름을 입력하세요"
                />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="email">이메일</Label>
                <Input
                  id="email"
                  type="email"
                  value={profileForm.email}
                  onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                  placeholder="이메일을 입력하세요"
                />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="organization">소속 기관</Label>
                <Input
                  id="organization"
                  value={profileForm.organization}
                  onChange={(e) => setProfileForm({ ...profileForm, organization: e.target.value })}
                  placeholder="대학교, 연구소 등"
                />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="bio">소개</Label>
                <textarea
                  id="bio"
                  value={profileForm.bio}
                  onChange={(e) => setProfileForm({ ...profileForm, bio: e.target.value })}
                  placeholder="간단한 자기소개를 작성하세요"
                  className="min-h-[100px] rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
              </div>
            </div>
          </div>
        );

      case "notifications":
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold mb-1">알림 설정</h3>
              <p className="text-sm text-muted-foreground">
                이메일 및 푸시 알림 설정을 관리합니다.
              </p>
            </div>

            <Separator />

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>주간 다이제스트</Label>
                  <p className="text-sm text-muted-foreground">매주 월요일 논문 요약 메일</p>
                </div>
                <Switch
                  checked={notifications.emailDigest}
                  onCheckedChange={(checked) => setNotifications({ ...notifications, emailDigest: checked })}
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>논문 분석 완료</Label>
                  <p className="text-sm text-muted-foreground">브리핑 생성 완료 시 알림</p>
                </div>
                <Switch
                  checked={notifications.paperComplete}
                  onCheckedChange={(checked) => setNotifications({ ...notifications, paperComplete: checked })}
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>주간 리포트</Label>
                  <p className="text-sm text-muted-foreground">사용 통계 및 인사이트</p>
                </div>
                <Switch
                  checked={notifications.weeklyReport}
                  onCheckedChange={(checked) => setNotifications({ ...notifications, weeklyReport: checked })}
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>마케팅 이메일</Label>
                  <p className="text-sm text-muted-foreground">새로운 기능 및 프로모션 소식</p>
                </div>
                <Switch
                  checked={notifications.marketing}
                  onCheckedChange={(checked) => setNotifications({ ...notifications, marketing: checked })}
                />
              </div>
            </div>
          </div>
        );

      case "subscription":
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold mb-1">구독 관리</h3>
              <p className="text-sm text-muted-foreground">
                현재 구독 플랜과 결제 정보를 확인합니다.
              </p>
            </div>

            <Separator />

            <div className="rounded-xl border border-primary/20 bg-primary/5 p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-sm text-muted-foreground">현재 플랜</p>
                  <p className="text-2xl font-bold capitalize">{user?.plan || "Free"}</p>
                </div>
                <Link to="/pricing">
                  <Button variant="outline">플랜 업그레이드</Button>
                </Link>
              </div>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-muted-foreground">논문 업로드</p>
                  <p className="font-medium">{user?.paperCount || 0} / {user?.monthlyLimit || 5}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">다음 갱신일</p>
                  <p className="font-medium">2026년 3월 5일</p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-medium">결제 수단</h4>
              <div className="flex items-center justify-between rounded-lg border p-4">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-14 rounded bg-gradient-to-r from-blue-600 to-blue-800 flex items-center justify-center">
                    <span className="text-white text-xs font-bold">VISA</span>
                  </div>
                  <div>
                    <p className="font-medium">**** **** **** 4242</p>
                    <p className="text-sm text-muted-foreground">만료: 12/28</p>
                  </div>
                </div>
                <Button variant="ghost" size="sm">변경</Button>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-medium">결제 내역</h4>
              <div className="rounded-lg border divide-y">
                {[
                  { date: "2026년 2월 5일", amount: "₩15,000", status: "완료" },
                  { date: "2026년 1월 5일", amount: "₩15,000", status: "완료" },
                  { date: "2025년 12월 5일", amount: "₩15,000", status: "완료" },
                ].map((payment, i) => (
                  <div key={i} className="flex items-center justify-between p-4">
                    <div>
                      <p className="font-medium">{payment.date}</p>
                      <p className="text-sm text-muted-foreground">Pro 월간 구독</p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">{payment.amount}</p>
                      <p className="text-sm text-green-600">{payment.status}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case "appearance":
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold mb-1">테마 설정</h3>
              <p className="text-sm text-muted-foreground">
                앱의 외관을 커스터마이즈합니다.
              </p>
            </div>

            <Separator />

            <div className="space-y-4">
              <div className="space-y-2">
                <Label>테마</Label>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { id: "light", label: "라이트", icon: Sun },
                    { id: "dark", label: "다크", icon: Moon },
                    { id: "system", label: "시스템", icon: Palette },
                  ].map((theme) => (
                    <button
                      key={theme.id}
                      onClick={() => setAppearance({ ...appearance, theme: theme.id })}
                      className={cn(
                        "flex flex-col items-center gap-2 rounded-lg border p-4 transition-colors",
                        appearance.theme === theme.id
                          ? "border-primary bg-primary/5"
                          : "border-border hover:border-muted-foreground"
                      )}
                    >
                      <theme.icon className={cn(
                        "h-6 w-6",
                        appearance.theme === theme.id ? "text-primary" : "text-muted-foreground"
                      )} />
                      <span className="text-sm font-medium">{theme.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <Label>글꼴 크기</Label>
                <Select
                  value={appearance.fontSize}
                  onValueChange={(value) => setAppearance({ ...appearance, fontSize: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="small">작게</SelectItem>
                    <SelectItem value="medium">보통</SelectItem>
                    <SelectItem value="large">크게</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>컴팩트 모드</Label>
                  <p className="text-sm text-muted-foreground">더 많은 콘텐츠를 화면에 표시</p>
                </div>
                <Switch
                  checked={appearance.compactMode}
                  onCheckedChange={(checked) => setAppearance({ ...appearance, compactMode: checked })}
                />
              </div>
            </div>
          </div>
        );

      case "language":
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold mb-1">언어 설정</h3>
              <p className="text-sm text-muted-foreground">
                앱에서 사용할 언어를 선택합니다.
              </p>
            </div>

            <Separator />

            <div className="space-y-4">
              <div className="space-y-2">
                <Label>인터페이스 언어</Label>
                <Select value={language} onValueChange={setLanguage}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ko">🇰🇷 한국어</SelectItem>
                    <SelectItem value="en">🇺🇸 English</SelectItem>
                    <SelectItem value="ja">🇯🇵 日本語</SelectItem>
                    <SelectItem value="zh">🇨🇳 中文</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>브리핑 언어</Label>
                <p className="text-sm text-muted-foreground mb-2">
                  AI가 생성하는 브리핑의 언어를 설정합니다.
                </p>
                <Select defaultValue="ko">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ko">🇰🇷 한국어</SelectItem>
                    <SelectItem value="en">🇺🇸 English</SelectItem>
                    <SelectItem value="original">원문 유지</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        );

      case "security":
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold mb-1">보안 설정</h3>
              <p className="text-sm text-muted-foreground">
                계정 보안과 로그인 설정을 관리합니다.
              </p>
            </div>

            <Separator />

            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 rounded-lg border">
                <div>
                  <p className="font-medium">비밀번호 변경</p>
                  <p className="text-sm text-muted-foreground">마지막 변경: 30일 전</p>
                </div>
                <Button variant="outline" size="sm">변경하기</Button>
              </div>

              <div className="flex items-center justify-between p-4 rounded-lg border">
                <div>
                  <p className="font-medium">2단계 인증</p>
                  <p className="text-sm text-muted-foreground">보안 강화를 위한 추가 인증</p>
                </div>
                <Button variant="outline" size="sm">설정하기</Button>
              </div>

              <div className="flex items-center justify-between p-4 rounded-lg border">
                <div>
                  <p className="font-medium">활성 세션</p>
                  <p className="text-sm text-muted-foreground">현재 2개의 기기에서 로그인됨</p>
                </div>
                <Button variant="outline" size="sm">모두 보기</Button>
              </div>

              <Separator />

              <div className="p-4 rounded-lg border border-destructive/50 bg-destructive/5">
                <p className="font-medium text-destructive">계정 삭제</p>
                <p className="text-sm text-muted-foreground mb-3">
                  계정을 삭제하면 모든 데이터가 영구적으로 삭제됩니다.
                </p>
                <Button variant="destructive" size="sm">계정 삭제</Button>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="flex min-h-screen w-full bg-background">
      <DashboardSidebar />

      <main className="flex-1 overflow-auto">
        <div className="p-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h1 className="text-3xl font-bold">설정</h1>
            <p className="text-muted-foreground mt-1">계정과 앱 환경을 관리합니다.</p>
          </motion.div>

          <div className="grid gap-8 lg:grid-cols-[240px_1fr]">
            {/* Settings Navigation */}
            <nav className="space-y-1">
              {settingsSections.map((section) => (
                <button
                  key={section.id}
                  onClick={() => setActiveSection(section.id)}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors",
                    activeSection === section.id
                      ? "bg-primary/10 text-primary font-medium"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  )}
                >
                  <section.icon className="h-4 w-4" />
                  {section.label}
                  <ChevronRight className={cn(
                    "h-4 w-4 ml-auto transition-transform",
                    activeSection === section.id && "rotate-90"
                  )} />
                </button>
              ))}
            </nav>

            {/* Settings Content */}
            <motion.div
              key={activeSection}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="rounded-xl border bg-card p-6"
            >
              {renderContent()}

              {/* Save Button */}
              <div className="mt-8 flex justify-end">
                <Button onClick={handleSave} disabled={isSaving}>
                  {isSaving ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      저장 중...
                    </>
                  ) : saved ? (
                    <>
                      <Check className="h-4 w-4" />
                      저장됨
                    </>
                  ) : (
                    <>
                      <Save className="h-4 w-4" />
                      저장하기
                    </>
                  )}
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </main>
    </div>
  );
}
