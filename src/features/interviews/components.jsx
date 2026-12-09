export const interviewDay = row => row.interviewDate || row.publishedAt;
export const known = value => Boolean(value && value !== '未明确');

function DateMeta({ label, date }) {
  return <span>{label} {date ? <time dateTime={date}>{date}</time> : '未明确'}</span>;
}

export function RecordMeta({ row, detail = false }) {
  const rounds = row.rounds.filter(known);
  return <div className="interview-meta">
    {(detail || row.interviewDate) && <DateMeta label="面试时间" date={row.interviewDate} />}
    {!detail && !row.interviewDate && <DateMeta label={row.publishedAt ? '发帖时间' : '时间'} date={row.publishedAt} />}
    <span>{known(row.recruitmentType) ? row.recruitmentType : '招聘类型未明确'}</span>
    {rounds.length > 0 && <span>{rounds.join('、')}</span>}
    {detail && <DateMeta label="发帖时间" date={row.publishedAt} />}
  </div>;
}
