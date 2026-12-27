// ==========================================
// 🚀 AI實作坊 名片識別機器人（起始版）
// ==========================================

const _RAW_LINE_TOKEN    = '';
const _RAW_ADMIN_USER_ID = '';
const _RAW_GEMINI_KEY    = '';
const _RAW_SHEET_ID      = '';

// 先填好 _RAW_LINE_TOKEN 並部署，再傳一句話給機器人，它會回你的 User ID
function doPost(e) {
  try {
    const event = JSON.parse(e.postData.contents).events[0];
    // LINE 按「Verify」時不會帶訊息，直接回 OK
    if (!event) return ContentService.createTextOutput("OK");

    if (_RAW_ADMIN_USER_ID === '' && event.replyToken) {
      replyMessage(event.replyToken, "🎯 成功攔截您的系統 User ID！\n請複製以下亂碼填回最上方 _RAW_ADMIN_USER_ID 中：\n\n" + event.source.userId);
    }
  } catch (error) {
    console.log("Error: " + error.toString());
  }
  return ContentService.createTextOutput("OK");
}

function replyMessage(replyToken, text) {
  UrlFetchApp.fetch('https://api.line.me/v2/bot/message/reply', {
    method: 'post',
    headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + _RAW_LINE_TOKEN },
    payload: JSON.stringify({ replyToken: replyToken, messages: [{ type: 'text', text: text }] })
  });
}
