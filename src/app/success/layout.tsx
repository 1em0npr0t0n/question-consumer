// app/success/layout.tsx
export default function SuccessLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-green-50">
      {' '}
      {/* 例如，一个成功的背景色 */}
      {/* 这里可以添加只属于success页面的特有头部或装饰 */}
      {/* <header className="bg-green-600 text-white p-4">
        <h1>操作成功！</h1>
      </header> */}
      <main className="p-8">
        {children} {/* 这里将是 app/success/page.tsx 的内容 */}
      </main>
      {/* 也可以选择不显示全局的Footer */}
    </div>
  );
}
