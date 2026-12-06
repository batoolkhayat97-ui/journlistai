import { downloadBlob } from '../../../utils/downloadBlob.js'
import { categoryLabels, policyLabels } from '../models/sourceOptions.js'

function csvCell(value) {
  const text = String(value)
  const safe = /^[\s\p{Cf}]*[=+@＝＋＠－-]|^[\t\r\n]/u.test(text) ? "'" + text : text
  return '"' + safe.replaceAll('"', '""') + '"'
}

export function sourceDirectoryCsv(records, translate = (label) => label) {
  const header = [
    'Source',
    'Website',
    'Domain',
    'Category',
    'Policy',
    'Date added',
    'Mock citations',
    'Editorial notes',
  ].map((label) => translate(label))
  const rows = records.map((source) => [
    source.name,
    source.website,
    source.domain,
    translate(categoryLabels[source.category]),
    translate(policyLabels[source.policy]),
    source.addedAt,
    source.citations,
    source.notes,
  ])
  return [header, ...rows].map((row) => row.map(csvCell).join(',')).join('\r\n') + '\r\n'
}

export function downloadSourceDirectory(records, translate) {
  const file = new Blob(['\uFEFF', sourceDirectoryCsv(records, translate)], { type: 'text/csv;charset=utf-8' })
  downloadBlob(file, 'journalist-ai-source-directory.csv')
}
