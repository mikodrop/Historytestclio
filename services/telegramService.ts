import { TELEGRAM_CONFIG } from "../constants";
import { UserData, AIAnalysisResult } from "../types";

export const sendResultToAdmin = async (
  userData: UserData,
  answers: Record<number, string>,
  analysis: AIAnalysisResult
): Promise<void> => {
  const { botToken, adminId } = TELEGRAM_CONFIG;
  
  // Format the message
  // We limit the length because Telegram has a message limit, but for this summary it should be fine.
  const message = `
🎯 *Новый результат теста!*

👤 *Пользователь:*
Имя: ${userData.name}
Класс: ${userData.grade}
Возраст: ${userData.age}
Email: ${userData.email}

🏆 *Результат:*
Профессия: *${analysis.recommendedPath}*
Совпадение: ${analysis.matchPercentage}%

📝 *Краткий анализ:*
${analysis.reasoning}

---
_Отправлено из веб-приложения профориентации_
  `;

  const url = `https://api.telegram.org/bot${botToken}/sendMessage`;

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        chat_id: adminId,
        text: message,
        parse_mode: "Markdown",
      }),
    });

    if (!response.ok) {
        console.error("Failed to send telegram message", await response.text());
    }
  } catch (error) {
    console.error("Error sending to Telegram:", error);
    // We do not throw here to avoid blocking the user UI if the admin notification fails
  }
};