import Card from "@/components/card"
// 1. Import the db.json file directly.
// The '@' alias points to your root directory.
import db from '@/db.json'

export default async function ProjectList() {
  // 2. Get the 'repos' array directly from the imported JSON data.
  // We assume your db.json file has a key named "repos".
  const repos = db.repos

  // 3. The 'fetch' call is completely removed!

  return (
    <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {repos.map(repo => (
        <li key={repo.id} className="mb-4">
          <Card className="font-mono h-full">
            <div className="flex justify-between items-center mb-4">
              <div className="font-semibold">{repo.title}</div>
              <div>🌟{repo.stargazers_count}</div>
            </div>

            <div>{repo.description}</div>
          </Card>
        </li>
      ))}
    </ul>
  )
}