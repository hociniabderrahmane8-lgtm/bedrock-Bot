const bedrock = require('bedrock-protocol')

const bot = bedrock.createClient({
  host: 'AbdoPro.aternos.me',
  port: 40266,
  username: 'BedrockBot',
  offline: true
})

bot.on('spawn', () => {
  console.log('✅ نجح البوت في الاتصال ودخل سيرفر البيدروك بنجاح!')
})

bot.on('error', (err) => {
  console.log('❌ حدث خطأ في الاتصال:', err)
})

bot.on('close', () => {
  console.log('⚠️ انقطع اتصال البوت بالسيرفر.')
})