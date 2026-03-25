import { Button, Card, CardContent, CardHeader, CardTitle } from "@my-mono/ui";

const posts = [
  {
    id: 1,
    title: "모노레포 시작하기",
    description: "Turborepo + pnpm으로 모노레포 세팅하는 방법",
    date: "2026-03-26",
  },
  {
    id: 2,
    title: "Next.js 15 새로운 기능",
    description: "React 19와 함께 달라진 Next.js 15의 주요 변경사항",
    date: "2026-03-25",
  },
];

export default function HomePage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="mb-2 text-4xl font-bold">Blog</h1>
      <p className="mb-10 text-gray-500">생각을 기록하는 공간</p>

      <div className="flex flex-col gap-4">
        {posts.map((post) => (
          <Card key={post.id}>
            <CardHeader>
              <p className="text-xs text-gray-400">{post.date}</p>
              <CardTitle>{post.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="mb-4 text-gray-600">{post.description}</p>
              <Button variant="outline" size="sm">
                읽기 →
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </main>
  );
}
