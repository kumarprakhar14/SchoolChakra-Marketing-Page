import type { ResourceItem } from '../data/resources';
import { ResourceArticleRenderer } from '../components/resources/ResourceArticleRenderer';

interface ResourceArticlePageProps {
  article: ResourceItem;
}

export function ResourceArticlePage({ article }: ResourceArticlePageProps) {
  return (
    <section className="relative z-10 w-full py-8 sm:py-12">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        <ResourceArticleRenderer article={article} />
      </div>
    </section>
  );
}
