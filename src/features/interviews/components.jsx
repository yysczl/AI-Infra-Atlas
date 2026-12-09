export const interviewDay = row => row.interviewDate || row.publishedAt;
export const known = value => Boolean(value && value !== '未明确');

export function RecordMeta({ row }) {
  const date = interviewDay(row);
  const rounds = row.rounds.filter(known);
  return <div className="interview-meta">
    <span>{row.interviewDate ? '面试时间' : date ? '发帖时间' : '时间未明确'}{date && <> <time dateTime={date}>{date}</time></>}</span>
    <span>{known(row.recruitmentType) ? row.recruitmentType : '招聘类型未明确'}</span>
    {rounds.length > 0 && <span>{rounds.join('、')}</span>}
  </div>;
}
