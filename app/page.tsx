import { sortPosts, allCoreContent } from 'pliny/utils/contentlayer'
import { allBlogs, allGoldenThoughtLists } from 'contentlayer/generated'
import Main from './Main'

export default async function Page() {
  const sortedPosts = sortPosts(allBlogs)
  const posts = allCoreContent(sortedPosts)
  const goldenThoughts = allGoldenThoughtLists[0]?.thoughts ?? []
  return <Main posts={posts} goldenThoughts={goldenThoughts} />
}
