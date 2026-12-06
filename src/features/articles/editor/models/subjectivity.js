export const classifications = {
  objective: { label: 'Objective', explanation: 'Demo fixture showing a neutral statement.' },
  mixed: { label: 'Mixed', explanation: 'Demo fixture combining an event with an attributed opinion.' },
  subjective: { label: 'Subjective', explanation: 'Demo fixture showing an evaluative judgment.' },
}

export const subjectivityFixture = {
  objective: 'The council met on Tuesday.',
  mixed: 'The council met on Tuesday in what critics called a rushed session.',
  subjective: 'The council made a terrible decision.',
}

export function classifyDemoSentence(text, translatedExamples) {
  return Object.keys(subjectivityFixture).find(
    (key) => subjectivityFixture[key] === text || translatedExamples[key] === text,
  )
}
