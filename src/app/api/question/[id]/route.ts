import { NextRequest, NextResponse } from "next/server";

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } } // 获取动态路由参数
) {
  try {
    // 1. 从 params 中获取 id
    const questionId = params.id;

    // 2. 从请求体中获取 JSON 数据
    const requestBody = await request.json();
    // 假设请求体格式为 { "content": "这是一个问题内容", "author": "user123" }
    const { content, author } = requestBody;

    // 3. 在这里进行你的业务逻辑，例如将数据保存到数据库
    // console.log(`接收到问题 ID: ${questionId} 的数据:`, { content, author });

    // 4. 返回一个成功的 JSON 响应
    return NextResponse.json(
      { 
        message: `问题 ${questionId} 已成功接收`,
        receivedData: { id: questionId, content, author }
      },
      { status: 200 } // HTTP 状态码 200 表示成功
    );
  } catch (error) {[]
    // 错误处理，例如请求体不是有效的 JSON
    return NextResponse.json(
      { error: '无效的 JSON 数据' },
      { status: 400 }
    );
  }
}