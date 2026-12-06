export function requestDemoSuggestion(request, { signal } = {}) {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(signal.reason)
      return
    }
    const { mode } = request ?? {}
    const field = (key) => (typeof request?.[key] === 'string' ? request[key].trim() : '')
    const timer = setTimeout(() => {
      signal?.removeEventListener('abort', abort)
      if (mode === 'transcript') {
        if (!field('transcript')) reject(new Error('Enter a transcript before generating a draft.'))
        else
          resolve(
            field('transcript')
              .split(/\r?\n/)
              .map((line) => line.trim())
              .filter(Boolean)
              .join('\n'),
          )
        return
      }
      if (!field('prompt')) {
        reject(new Error('Enter a prompt before sending.'))
        return
      }
      if ((mode === 'rewrite' || mode === 'neutral') && !field('selectedText')) {
        reject(new Error('Select text in the article to try a rewrite.'))
        return
      }
      if (mode === 'headline') {
        const headline = field('title').replace(/\s+/g, ' ').replace(/\.$/, '')
        if (!headline) reject(new Error('Enter a headline before requesting a demo suggestion.'))
        else resolve(headline)
        return
      }
      if (mode === 'neutral') {
        const neutral = field('selectedText')
          .replace(/\s+/g, ' ')
          .replace(/^(?:obviously|clearly|undoubtedly),?\s+/i, '')
        resolve(neutral ? neutral[0].toUpperCase() + neutral.slice(1) : field('selectedText'))
        return
      }
      resolve(
        field('selectedText')
          ? field('selectedText').replace(/\s+/g, ' ')
          : field('writingExample') || '[Describe what happened and attribute each claim to its source.]',
      )
    }, 350)
    function abort() {
      clearTimeout(timer)
      reject(signal.reason)
    }
    signal?.addEventListener('abort', abort, { once: true })
  })
}

export const demoWriterServices = {
  requestSuggestion: requestDemoSuggestion,
  generateDraft(input, options) {
    return requestDemoSuggestion({ ...input, mode: 'transcript' }, options)
  },
}
