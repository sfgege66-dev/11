/**
 * Moltbook 发帖脚本（调用 function/molt 模块）
 * 用法: node script/post_moltbook.js "标题" "正文" [submolt]
 * 环境变量: MOLTBOOK_API_KEY，或从 ~/.config/moltbook/credentials.json 读取
 */

import { getApiKey, createPost } from "../function/molt.js";

async function main() {
  const [title, content, submolt] = process.argv.slice(2);
  if (!title || !content) {
    console.error("用法: node script/post_moltbook.js \"标题\" \"正文\" [submolt]");
    console.error("示例: node script/post_moltbook.js \"Hello\" \"My first post!\" general");
    process.exit(1);
  }

  try {
    const apiKey = getApiKey();
    const result = await createPost(apiKey, {
      submolt: submolt || "general",
      title,
      content,
    });
    console.log("发帖成功:", result.success !== false ? "是" : "否");
    if (result.post) console.log("帖子:", result.post);
    else console.log(result);
  } catch (err) {
    console.error(err.message);
    process.exit(1);
  }
}

main();
