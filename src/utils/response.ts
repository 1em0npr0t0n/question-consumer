// utils/response.ts
import { NextResponse } from 'next/server';

/**
 * 创建标准错误响应
 */
export function createErrorResponse(
  message: string,
  status: number = 400,
  code?: string,
) {
  return NextResponse.json(
    {
      error: message,
      errno: code || `HTTP_${status}`, // 可自定义错误码
      timestamp: new Date().toISOString(),
    },
    { status },
  );
}

/**
 * 创建标准成功响应
 */
export function createSuccessResponse(
  data: { message: string; errno: number },
  status: number = 200,
) {
  return NextResponse.json({ data }, { status });
}
