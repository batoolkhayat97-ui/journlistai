export function requestDemoSuggestion(request, { signal } = {}) {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(signal.reason)
      return
    }
    const timer = setTimeout(() => {
      signal?.removeEventListener('abort', abort)
      if (request.mode === 'transcript') {
        if (!request.transcript.trim()) reject(new Error('Enter a transcript before generating a draft.'))
        else resolve(request.transcript.trim().split(/\r?\n/).map((line) => line.trim()).filter(Boolean).join('\n'))
        return
      }
      if (!request.prompt.trim()) {
        reject(new Error('Enter a prompt before sending.'))
        return
      }
      if ((request.mode === 'rewrite' || request.mode === 'neutral') && !request.selectedText.trim()) {
        reject(new Error('Select text in the article to try a rewrite.'))
        return
      }
      if (request.mode === 'headline') {
        const headline = request.title.trim().replace(/\s+/g, ' ').replace(/\.$/, '')
        if (!headline) reject(new Error('Enter a headline before requesting a demo suggestion.'))
        else resolve(headline)
        return
      }
      if (request.mode === 'neutral') {
        const neutral = request.selectedText.trim().replace(/\s+/g, ' ').replace(/^(?:obviously|clearly|undoubtedly),?\s+/i, '')
        resolve(neutral ? neutral[0].toUpperCase() + neutral.slice(1) : request.selectedText.trim())
        return
      }
      resolve(request.selectedText.trim()
        ? request.selectedText.trim().replace(/\s+/g, ' ')
        : '[Describe what happened and attribute each claim to its source.]')
    }, 350)
    function abort() {
      clearTimeout(timer)
      reject(signal.reason)
    }
    signal?.addEventListener('abort', abort, { once: true })
  })
}

