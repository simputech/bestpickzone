import type { Metadata } from 'next'
import { withSeo } from '@/lib/seo-metadata'
import { withArticleMetadataDefaults } from '@/lib/article-metadata'
import ShopperHub from '@/components/ShopperHub'
import { clusterHubs } from '@/lib/cluster-hub-content'

const hub = clusterHubs['desk-setup']

export const metadata: Metadata = withSeo(withArticleMetadataDefaults({
  title: hub.content.title,
  description: hub.description,
  alternates: { canonical: `https://bestpickzone.com${hub.content.path}` },
  openGraph: { type: 'website', url: `https://bestpickzone.com${hub.content.path}` },
}, { category: 'wfh', metadataType: 'website' }), hub.content.path)

export default function Page() {
  return <ShopperHub content={hub.content} groups={hub.groups} parent={hub.parent} kicker={hub.kicker} />
}
