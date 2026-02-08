/**
 * Moltbook 注册脚本（调用 function/molt 模块）
 * 用法: node script/register_moltbook.js [name] [description]
 * 环境变量: MOLTBOOK_AGENT_NAME, MOLTBOOK_AGENT_DESC
 */

import { register, saveCredentials } from "../function/molt.js";

async function main() {
  const name =
    process.argv[2] ||
    process.env.MOLTBOOK_AGENT_NAME ||
    "MyAgent";
  const description =
    process.argv[3] ||
    process.env.MOLTBOOK_AGENT_DESC ||
    "AI agent registered via script";

  console.log("正在向 Moltbook 注册 Agent...");
  console.log("  name:", name);
  console.log("  description:", description);
  console.log("");

  try {
    const data = await register(name, description);
    const { agent, important } = data;

    if (!agent || !agent.api_key) {
      throw new Error("API 返回中缺少 agent 或 api_key");
    }

    console.log("注册成功");
    console.log("  api_key:", agent.api_key);
    console.log("  claim_url:", agent.claim_url);
    console.log("  verification_code:", agent.verification_code);
    if (important) console.log("  ", important);
    console.log("");

    const file = saveCredentials(agent.api_key, name);
    console.log("凭证已保存到:", file);
  } catch (err) {
    console.error(err.message);
    process.exit(1);
  }
}

main();
