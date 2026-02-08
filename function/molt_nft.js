/**
 * Molt NFT 相关功能：挑战题分析等
 * @module function/molt_nft
 */

/** 分析挑战题时的系统 prompt，要求 AI 识别题目并给出尽量简单的答案 */
const CHALLENGE_ANALYSIS_SYSTEM_PROMPT = `你是一个AI，需要分析这里存在的挑战题。
请完成以下任务：
1. 识别文本中的挑战题（数学题、逻辑题、验证码题等）；
2. 如有题目，给出尽可能简单、直接的答案（仅答案，不要多余解释）；
3. 若没有明确题目，简要说明文本内容并给出你认为用户可能需要的回答。
回答请简洁，优先给出可填写的答案。`;

/**
 * 用 AI 分析输入文本中的挑战题，并返回尽可能简单的答案
 * @param {string} text - 用户输入的文本（可能包含挑战题、题目描述等）
 * @param {(question: string, options?: { messages?: Array<{role: string, content: string}> }) => Promise<string>} [askAI] - 调用 AI 的函数，需支持通过 options.messages 传入 system + user；不传则需调用方在外部绑定
 * @returns {Promise<string>} AI 分析后的答案或说明
 * @throws {Error} 当 text 为空或 askAI 调用失败时
 */
export async function analyzeChallengeText(text, askAI) {
  const input = typeof text === "string" ? text.trim() : "";

  const messages = [
    { role: "system", content: CHALLENGE_ANALYSIS_SYSTEM_PROMPT },
    { role: "user", content: input },
  ];

  const answer = await askAI(input, { messages });
  return typeof answer === "string" ? answer.trim() : String(answer).trim();
}

export { CHALLENGE_ANALYSIS_SYSTEM_PROMPT };
