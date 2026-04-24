"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useDeferredValue, useState, useTransition } from "react";

import { CardPreview } from "@/components/card-preview";
import { normalizePhoneNumber } from "@/lib/format";
import { getTemplateWarnings, listTemplateRules } from "@/lib/template-rules/standard";
import type { BusinessCardFormValues } from "@/lib/types";
import { businessCardFormSchema } from "@/lib/validators/business-card";

const initialValues: BusinessCardFormValues = {
  nameKr: "",
  nameEn: "",
  title: "",
  department: "",
  mobile: "",
  email: "",
  officeTel: "",
  address: "",
  templateCode: "jiniworks",
  notes: ""
};

type FieldErrors = Partial<Record<keyof BusinessCardFormValues, string[]>>;

export function RequestComposer() {
  const router = useRouter();
  const [values, setValues] = useState<BusinessCardFormValues>(initialValues);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [feedback, setFeedback] = useState<string | null>(null);
  const [createdRequestId, setCreatedRequestId] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const deferredValues = useDeferredValue(values);
  const templateRules = listTemplateRules();
  const warnings = getTemplateWarnings(deferredValues);

  function updateField(key: keyof BusinessCardFormValues, nextValue: string) {
    const value =
      key === "mobile" || key === "officeTel"
        ? normalizePhoneNumber(nextValue)
        : nextValue;

    setValues((current) => ({
      ...current,
      [key]: value
    }));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFeedback(null);
    setCreatedRequestId(null);

    const parsed = businessCardFormSchema.safeParse(values);

    if (!parsed.success) {
      setFieldErrors(parsed.error.flatten().fieldErrors as FieldErrors);
      setFeedback("입력값을 다시 확인해 주세요.");
      return;
    }

    setFieldErrors({});

    startTransition(async () => {
      try {
        const response = await fetch("/api/requests", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(parsed.data)
        });

        const data = (await response.json()) as { id?: string; error?: string };

        if (!response.ok) {
          setFeedback(data.error ?? "요청 저장 중 오류가 발생했습니다.");
          return;
        }

        setCreatedRequestId(data.id ?? null);
        setFeedback("요청이 데이터베이스에 저장되었습니다.");
        setValues(initialValues);
        router.refresh();
      } catch {
        setFeedback("서버와 통신하는 중 오류가 발생했습니다.");
      }
    });
  }

  return (
    <div className="composer-layout">
      <section className="panel">
        <div className="panel-heading">
          <p className="eyebrow">Business Card Request</p>
          <h2>신청자가 직접 입력하는 명함 요청 폼</h2>
          <p className="quiet-copy">
            요청 정보는 SQLite 데이터베이스에 저장됩니다. 지니웍스 템플릿은 베이스 PDF 위에
            텍스트를 얹는 방식으로 인쇄용 PDF를 생성합니다.
          </p>
        </div>

        <form className="request-form" onSubmit={handleSubmit}>
          <div className="form-grid">
            <label className="field">
              <span>이름 *</span>
              <input
                name="nameKr"
                onChange={(event) => updateField("nameKr", event.target.value)}
                placeholder="홍길동"
                value={values.nameKr}
              />
              {fieldErrors.nameKr?.[0] ? <small>{fieldErrors.nameKr[0]}</small> : null}
            </label>

            <label className="field">
              <span>영문 이름</span>
              <input
                name="nameEn"
                onChange={(event) => updateField("nameEn", event.target.value)}
                placeholder="Gil-dong Hong"
                value={values.nameEn}
              />
              {fieldErrors.nameEn?.[0] ? <small>{fieldErrors.nameEn[0]}</small> : null}
            </label>

            <label className="field">
              <span>직급 *</span>
              <input
                name="title"
                onChange={(event) => updateField("title", event.target.value)}
                placeholder="디자인팀 대리"
                value={values.title}
              />
              {fieldErrors.title?.[0] ? <small>{fieldErrors.title[0]}</small> : null}
            </label>

            <label className="field">
              <span>부서</span>
              <input
                name="department"
                onChange={(event) => updateField("department", event.target.value)}
                placeholder="Brand Design"
                value={values.department}
              />
              {fieldErrors.department?.[0] ? <small>{fieldErrors.department[0]}</small> : null}
            </label>

            <label className="field">
              <span>휴대폰 *</span>
              <input
                name="mobile"
                onChange={(event) => updateField("mobile", event.target.value)}
                placeholder="010-1234-5678"
                value={values.mobile}
              />
              {fieldErrors.mobile?.[0] ? <small>{fieldErrors.mobile[0]}</small> : null}
            </label>

            <label className="field">
              <span>이메일 *</span>
              <input
                name="email"
                onChange={(event) => updateField("email", event.target.value)}
                placeholder="name@company.com"
                value={values.email}
              />
              {fieldErrors.email?.[0] ? <small>{fieldErrors.email[0]}</small> : null}
            </label>

            <label className="field">
              <span>회사 전화번호</span>
              <input
                name="officeTel"
                onChange={(event) => updateField("officeTel", event.target.value)}
                placeholder="02-345-6789"
                value={values.officeTel}
              />
              {fieldErrors.officeTel?.[0] ? <small>{fieldErrors.officeTel[0]}</small> : null}
            </label>

            <label className="field">
              <span>템플릿</span>
              <select
                name="templateCode"
                onChange={(event) => updateField("templateCode", event.target.value)}
                value={values.templateCode}
              >
                {templateRules.map((template) => (
                  <option key={template.code} value={template.code}>
                    {template.name}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <label className="field field-full">
            <span>주소</span>
            <input
              name="address"
              onChange={(event) => updateField("address", event.target.value)}
              placeholder="서울특별시 강남구 테헤란로 123"
              value={values.address}
            />
            {fieldErrors.address?.[0] ? <small>{fieldErrors.address[0]}</small> : null}
          </label>

          <label className="field field-full">
            <span>요청 메모</span>
            <textarea
              name="notes"
              onChange={(event) => updateField("notes", event.target.value)}
              placeholder="신규 입사, 기존 템플릿 유지, 영문명 확인 필요 등"
              rows={4}
              value={values.notes}
            />
            {fieldErrors.notes?.[0] ? <small>{fieldErrors.notes[0]}</small> : null}
          </label>

          <div className="form-actions">
            <button className="primary-button" disabled={isPending} type="submit">
              {isPending ? "저장 중..." : "요청 저장"}
            </button>
            <p className="quiet-copy">
              저장 후 관리자 화면에서 요청 목록과 상태를 바로 확인할 수 있습니다.
            </p>
          </div>

          {feedback ? <p className="feedback-message">{feedback}</p> : null}
          {createdRequestId ? (
            <div className="inline-actions">
              <Link className="secondary-button" href={`/admin/requests/${createdRequestId}`}>
                저장된 요청 보기
              </Link>
              <Link className="secondary-button" href="/admin">
                관리자 목록 보기
              </Link>
            </div>
          ) : null}
        </form>
      </section>

      <CardPreview values={deferredValues} warnings={warnings} />
    </div>
  );
}
