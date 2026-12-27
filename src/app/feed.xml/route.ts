import { WEBSITE_DESCRIPTION, WEBSITE_HOST_URL } from '@/lib/constants'
import { allPosts } from 'contentlayer2/generated'
import RSS from 'rss'

export async function GET() {
  const feed = new RSS({
    title: 'Gino Notes',
    description: WEBSITE_DESCRIPTION,
    site_url: WEBSITE_HOST_URL,
    feed_url: `${WEBSITE_HOST_URL}/feed.xml`,
    language: 'zh-CN',
    pubDate: new Date(),
    copyright: `All rights reserved ${new Date().getFullYear()}, Gino Zhang`,
  })

  allPosts
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .forEach((post) => {
      feed.item({
        title: post.title,
        description: post.description,
        url: `${WEBSITE_HOST_URL}${post.url}`,
        date: new Date(post.date),
        categories: [post.category],
        author: 'Gino Zhang',
      })
    })

  return new Response(feed.xml({ indent: true }), {
    headers: {
      'Content-Type': 'application/xml',
    },
  })
}