// Validate hostname syntax locally. No DNS or availability checks are performed.
export function normalizeWebsite(input) {
  const value = input.trim()
  if (!value || /[\s\\\p{Cc}]/u.test(value)) return null

  const hasProtocol = /^https?:\/\//i.test(value)
  if (!hasProtocol && /[:/?#]/.test(value)) return null
  if (/%(?![a-f0-9]{2})/i.test(value)) return null

  const address = hasProtocol ? value : 'https://' + value
  const authority = address.match(/^https?:\/\/([^/?#]+)/i)?.[1]
  if (!authority || !/^[^:@%]+(?::\d+)?$/.test(authority)) return null

  try {
    const url = new URL(address)
    const hostname = url.hostname.replace(/\.$/, '')
    const domain = hostname.replace(/^www\./, '')
    const labels = domain.split('.')
    const suffix = labels.at(-1)
    if (
      domain.length > 253 ||
      labels.length < 2 ||
      !/^(?:[a-z]{2,63}|xn--[a-z0-9-]+)$/.test(suffix) ||
      /(?:^|\.)(?:localhost|local|internal|onion|lan|home\.arpa)$/.test(domain) ||
      !labels.every((label) => /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(label))
    ) {
      return null
    }
    url.hostname = hostname
    return { domain, website: url.href }
  } catch {
    return null
  }
}

export function domainMatches(domain, policyDomain) {
  return domain === policyDomain || Boolean(domain?.endsWith('.' + policyDomain))
}
