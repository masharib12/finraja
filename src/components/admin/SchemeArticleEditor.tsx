import { Plus, Trash2 } from 'lucide-react';
import type { SchemeArticleSection, SchemeRecord } from '../../types/cms.ts';

interface SchemeArticleEditorProps {
  value: Partial<SchemeRecord>;
  onChange: (next: Partial<SchemeRecord>) => void;
  inputCls: string;
  textAreaCls: string;
}

export function SchemeArticleEditor({
  value,
  onChange,
  inputCls,
  textAreaCls,
}: SchemeArticleEditorProps) {
  const sections = value.articleSections || [];
  const related = value.relatedPosts || [];
  const conclusion = value.conclusion || { heading: 'Conclusion', paragraphs: [] };

  const updateSection = (idx: number, patch: Partial<SchemeArticleSection>) => {
    const next = [...sections];
    next[idx] = { ...next[idx], ...patch };
    onChange({ ...value, articleSections: next });
  };

  const updateTableCell = (sIdx: number, rIdx: number, cIdx: number, cellVal: string) => {
    const sec = sections[sIdx];
    if (!sec.table) return;
    const rows = sec.table.rows.map((row, ri) =>
      ri === rIdx
        ? { ...row, cells: row.cells.map((cell, ci) => (ci === cIdx ? cellVal : cell)) }
        : row,
    );
    updateSection(sIdx, { table: { ...sec.table, rows } });
  };

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs font-bold uppercase tracking-wide text-[#0B214D]">
          Article Metadata, Policy Tables &amp; Related Posts
        </p>
        <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
          <input
            type="checkbox"
            checked={Boolean(value.showShareAndComments)}
            onChange={(e) => onChange({ ...value, showShareAndComments: e.target.checked })}
          />
          <span>Show Share Post &amp; Comments</span>
        </label>
      </div>

      {/* Author / Published Date / Time */}
      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        <input
          className={inputCls}
          placeholder="Author (e.g. CA Anand Daga)"
          value={value.authorName || ''}
          onChange={(e) => onChange({ ...value, authorName: e.target.value })}
        />
        <input
          className={inputCls}
          placeholder="Published Date (e.g. February 18, 2026)"
          value={value.publishedDate || ''}
          onChange={(e) => onChange({ ...value, publishedDate: e.target.value })}
        />
        <input
          className={inputCls}
          placeholder="Published Time (e.g. 12:09 PM)"
          value={value.publishedTime || ''}
          onChange={(e) => onChange({ ...value, publishedTime: e.target.value })}
        />
      </div>

      {/* Rich Policy Sections with Responsive Tables */}
      <div className="space-y-3 border-t border-slate-200 pt-3">
        <div className="flex items-center justify-between">
          <p className="text-xs font-semibold text-[#0B214D]">
            Policy Sections &amp; Incentive Tables ({sections.length})
          </p>
          <button
            type="button"
            onClick={() =>
              onChange({
                ...value,
                articleSections: [
                  ...sections,
                  {
                    id: `section-${Date.now()}`,
                    heading: '',
                    intro: '',
                    tableTitle: '',
                    table: {
                      columns: [
                        { label: 'Incentive Type', align: 'left' },
                        { label: 'Financial Benefit', align: 'left' },
                      ],
                      rows: [{ cells: ['', ''] }],
                    },
                    supportingParagraph: '',
                  },
                ],
              })
            }
            className="inline-flex items-center gap-1 rounded border border-[#0B214D] px-2 py-1 text-[11px] font-semibold text-[#0B214D] hover:bg-[#0B214D] hover:text-white cursor-pointer"
          >
            <Plus className="h-3 w-3" /> Add Section
          </button>
        </div>

        {sections.map((sec, sIdx) => (
          <div
            key={sec.id || `sec-${sIdx}`}
            className="space-y-2.5 rounded-lg border border-slate-200 bg-slate-50/70 p-3"
          >
            <div className="flex items-center gap-2">
              <input
                className={`${inputCls} flex-1 h-9 font-semibold`}
                placeholder="Section Heading"
                value={sec.heading}
                onChange={(e) => updateSection(sIdx, { heading: e.target.value })}
              />
              <button
                type="button"
                onClick={() =>
                  onChange({
                    ...value,
                    articleSections: sections.filter((_, idx) => idx !== sIdx),
                  })
                }
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded border border-red-200 text-red-600 hover:bg-red-50 cursor-pointer"
                aria-label="Remove section"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
            <textarea
              rows={2}
              className={textAreaCls}
              placeholder="Section lead paragraph"
              value={sec.intro || ''}
              onChange={(e) => updateSection(sIdx, { intro: e.target.value })}
            />
            {sec.table && (
              <div className="space-y-2 rounded border border-slate-200 bg-white p-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <input
                    className={`${inputCls} h-8 max-w-sm text-xs`}
                    placeholder="Table Title"
                    value={sec.tableTitle || ''}
                    onChange={(e) => updateSection(sIdx, { tableTitle: e.target.value })}
                  />
                  <button
                    type="button"
                    onClick={() =>
                      updateSection(sIdx, {
                        table: {
                          ...sec.table!,
                          rows: [
                            ...sec.table!.rows,
                            { cells: sec.table!.columns.map(() => '') },
                          ],
                        },
                      })
                    }
                    className="inline-flex items-center gap-1 rounded border border-[#0F98DD] px-2 py-1 text-[11px] font-semibold text-[#0F98DD] hover:bg-[#EBF6FC] cursor-pointer"
                  >
                    <Plus className="h-3 w-3" /> Add Row
                  </button>
                </div>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {sec.table.columns.map((col, cIdx) => (
                    <input
                      key={`col-${cIdx}`}
                      className={`${inputCls} h-8 text-xs font-semibold`}
                      placeholder={`Column ${cIdx + 1} Header`}
                      value={col.label}
                      onChange={(e) => {
                        const cols = sec.table!.columns.map((c, ci) =>
                          ci === cIdx ? { ...c, label: e.target.value } : c,
                        );
                        updateSection(sIdx, { table: { ...sec.table!, columns: cols } });
                      }}
                    />
                  ))}
                </div>
                <div className="space-y-1.5">
                  {sec.table.rows.map((row, rIdx) => (
                    <div key={`row-${rIdx}`} className="flex items-center gap-2">
                      <div className="grid flex-1 grid-cols-1 gap-2 sm:grid-cols-2">
                        {row.cells.map((cell, cIdx) => (
                          <input
                            key={`cell-${rIdx}-${cIdx}`}
                            className={`${inputCls} h-8 text-xs`}
                            value={cell}
                            onChange={(e) => updateTableCell(sIdx, rIdx, cIdx, e.target.value)}
                          />
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          updateSection(sIdx, {
                            table: {
                              ...sec.table!,
                              rows: sec.table!.rows.filter((_, ri) => ri !== rIdx),
                            },
                          })
                        }
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-red-200 text-red-600 hover:bg-red-50 cursor-pointer"
                        aria-label="Remove row"
                      >
                        <Trash2 className="h-3 w-3" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
            <textarea
              rows={2}
              className={textAreaCls}
              placeholder="Supporting paragraph below table"
              value={sec.supportingParagraph || ''}
              onChange={(e) => updateSection(sIdx, { supportingParagraph: e.target.value })}
            />
          </div>
        ))}
      </div>

      {/* Conclusion & Contact CTA */}
      <div className="space-y-2.5 border-t border-slate-200 pt-3">
        <p className="text-xs font-semibold text-[#0B214D]">Conclusion &amp; Contact Call to Action</p>
        <input
          className={`${inputCls} h-9`}
          placeholder="Conclusion heading"
          value={conclusion.heading || ''}
          onChange={(e) =>
            onChange({
              ...value,
              conclusion: { ...conclusion, heading: e.target.value },
            })
          }
        />
        <textarea
          rows={4}
          className={textAreaCls}
          placeholder="Conclusion paragraphs (separate paragraphs with blank lines)"
          value={(conclusion.paragraphs || []).join('\n\n')}
          onChange={(e) =>
            onChange({
              ...value,
              conclusion: {
                ...conclusion,
                paragraphs: e.target.value.split(/\n{2,}/),
              },
            })
          }
        />
        <div className="grid grid-cols-1 gap-2 md:grid-cols-3">
          <input
            className={`${inputCls} h-9 text-xs`}
            placeholder="CTA Phone (e.g. +91 9373114747)"
            value={conclusion.contactCta?.phoneLabel || ''}
            onChange={(e) => {
              const label = e.target.value;
              onChange({
                ...value,
                conclusion: {
                  ...conclusion,
                  contactCta: {
                    heading: conclusion.contactCta?.heading || 'Contact Call to Action',
                    prefixText: conclusion.contactCta?.prefixText || 'Call us now:',
                    middleText: conclusion.contactCta?.middleText || 'or visit',
                    suffixText: conclusion.contactCta?.suffixText || 'for quick assistance.',
                    linkLabel: conclusion.contactCta?.linkLabel || 'Finraja Contact',
                    linkUrl: conclusion.contactCta?.linkUrl || 'https://finraja.com/contact/',
                    phoneLabel: label,
                    phoneHref: `tel:${label.replace(/[^+\d]/g, '')}`,
                  },
                },
              });
            }}
          />
          <input
            className={`${inputCls} h-9 text-xs`}
            placeholder="Contact Link Label"
            value={conclusion.contactCta?.linkLabel || ''}
            onChange={(e) =>
              onChange({
                ...value,
                conclusion: {
                  ...conclusion,
                  contactCta: {
                    heading: conclusion.contactCta?.heading || 'Contact Call to Action',
                    prefixText: conclusion.contactCta?.prefixText || 'Call us now:',
                    middleText: conclusion.contactCta?.middleText || 'or visit',
                    suffixText: conclusion.contactCta?.suffixText || 'for quick assistance.',
                    phoneLabel: conclusion.contactCta?.phoneLabel || '',
                    phoneHref: conclusion.contactCta?.phoneHref || '',
                    linkUrl: conclusion.contactCta?.linkUrl || '',
                    linkLabel: e.target.value,
                  },
                },
              })
            }
          />
          <input
            className={`${inputCls} h-9 text-xs`}
            placeholder="Contact Link URL"
            value={conclusion.contactCta?.linkUrl || ''}
            onChange={(e) =>
              onChange({
                ...value,
                conclusion: {
                  ...conclusion,
                  contactCta: {
                    heading: conclusion.contactCta?.heading || 'Contact Call to Action',
                    prefixText: conclusion.contactCta?.prefixText || 'Call us now:',
                    middleText: conclusion.contactCta?.middleText || 'or visit',
                    suffixText: conclusion.contactCta?.suffixText || 'for quick assistance.',
                    phoneLabel: conclusion.contactCta?.phoneLabel || '',
                    phoneHref: conclusion.contactCta?.phoneHref || '',
                    linkLabel: conclusion.contactCta?.linkLabel || 'Finraja Contact',
                    linkUrl: e.target.value,
                  },
                },
              })
            }
          />
        </div>
      </div>

      {/* Related Posts */}
      <div className="space-y-2 border-t border-slate-200 pt-3">
        <div className="flex items-center justify-between">
          <p className="text-xs font-semibold text-[#0B214D]">Related Posts ({related.length})</p>
          <button
            type="button"
            onClick={() =>
              onChange({
                ...value,
                relatedPosts: [...related, { title: '', date: '', slug: '' }],
              })
            }
            className="inline-flex items-center gap-1 rounded border border-[#0B214D] px-2 py-1 text-[11px] font-semibold text-[#0B214D] hover:bg-[#0B214D] hover:text-white cursor-pointer"
          >
            <Plus className="h-3 w-3" /> Add Related Post
          </button>
        </div>
        {related.map((post, idx) => (
          <div key={`rel-${idx}`} className="grid grid-cols-1 gap-2 sm:grid-cols-12 items-center">
            <input
              className={`${inputCls} h-8 text-xs sm:col-span-5`}
              placeholder="Post Title"
              value={post.title}
              onChange={(e) => {
                const next = [...related];
                next[idx] = { ...post, title: e.target.value };
                onChange({ ...value, relatedPosts: next });
              }}
            />
            <input
              className={`${inputCls} h-8 text-xs sm:col-span-3`}
              placeholder="Date (e.g. 03 Mar 2025)"
              value={post.date}
              onChange={(e) => {
                const next = [...related];
                next[idx] = { ...post, date: e.target.value };
                onChange({ ...value, relatedPosts: next });
              }}
            />
            <input
              className={`${inputCls} h-8 text-xs font-mono sm:col-span-3`}
              placeholder="CMS slug (optional)"
              value={post.slug || ''}
              onChange={(e) => {
                const next = [...related];
                next[idx] = { ...post, slug: e.target.value };
                onChange({ ...value, relatedPosts: next });
              }}
            />
            <button
              type="button"
              onClick={() =>
                onChange({
                  ...value,
                  relatedPosts: related.filter((_, i) => i !== idx),
                })
              }
              className="flex h-8 items-center justify-center rounded border border-red-200 text-red-600 hover:bg-red-50 cursor-pointer sm:col-span-1"
              aria-label="Remove related post"
            >
              <Trash2 className="h-3 w-3" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
