const https = require('https')

// >> {"source":"ko", "target":"en", "text":"안녕"}
function main(params) {
  return new Promise((resolve) => {
    const postData = JSON.stringify({
      source: params.source,
      target: params.target,
      text: params.text
    })

    const options = {
      hostname: 'papago.apigw.ntruss.com',
      path: '/nmt/v1/translation',
      method: 'POST',
      headers: {
        'X-NCP-APIGW-API-KEY-ID': '',
        'X-NCP-APIGW-API-KEY': '',
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(postData)
      }
    }

    const req = https.request(options, (res) => {
      let body = ''
      res.on('data', (chunk) => body += chunk)
      res.on('end', () => {
        try {
          const data = JSON.parse(body)
          if (res.statusCode < 200 || res.statusCode >= 300) {
            return resolve({ error: data })
          }
          resolve({ result: data.message.result.translatedText })
        } catch (err) {
          resolve({ error: 'JSON 파싱 실패', raw: body })
        }
      })
    })

    req.on('error', (err) => {
      resolve({ error: err.message })
    })

    req.write(postData)
    req.end()
  })
}
